import { site } from "@/content/site";
import type { Lead } from "@/lib/validators/lead";

/**
 * Sends each new enquiry to the admissions WhatsApp number from the server.
 * The visitor's browser never opens WhatsApp.
 *
 * Two providers are supported. The first one with its env vars set is used:
 *
 * 1. Meta WhatsApp Cloud API (official). Set WHATSAPP_CLOUD_TOKEN,
 *    WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_TEMPLATE. Messages to the admissions
 *    phone count as business-initiated, so they must use an approved template.
 *    The template body takes 7 parameters, in this order: name, phone, email,
 *    interest, best time to call, message, page.
 * 2. CallMeBot (free personal-notification gateway). Set CALLMEBOT_APIKEY.
 *    The key is issued to the receiving number itself.
 *
 * The recipient is WHATSAPP_LEAD_TO, or the site's WhatsApp number when that
 * is unset.
 */

const TIMEOUT_MS = 8_000;
const ATTEMPTS = 2;

const INTEREST_LABEL: Record<Lead["interest"], string> = {
  aviation: "Aviation",
  it: "IT & Software",
  "not-sure": "Not sure yet",
};

const SOURCE_LABEL: Record<Lead["source"], string> = {
  "book-call": "Book Free Call",
  whatsapp: "WhatsApp button",
  contact: "Contact page",
  landing: "Landing page",
};

export type WhatsAppProvider = "cloud" | "callmebot";

export function whatsappProvider(): WhatsAppProvider | null {
  const env = process.env;
  if (env.WHATSAPP_CLOUD_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID && env.WHATSAPP_TEMPLATE) {
    return "cloud";
  }
  if (env.CALLMEBOT_APIKEY) return "callmebot";
  return null;
}

function recipient() {
  return (process.env.WHATSAPP_LEAD_TO || site.whatsapp.number).replace(/\D/g, "");
}

/** Template parameters reject newlines, tabs and runs of spaces, and must not be empty. */
function param(value: string | undefined) {
  const clean = (value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/ {2,}/g, " ")
    .trim();
  return clean || "-";
}

function fields(lead: Lead) {
  return {
    name: lead.name,
    phone: lead.phone,
    email: lead.email,
    interest: INTEREST_LABEL[lead.interest],
    time: lead.preferredTime || "-",
    message: lead.message || "-",
    page: SOURCE_LABEL[lead.source],
  };
}

export function leadText(lead: Lead) {
  const f = fields(lead);
  return [
    "*New enquiry: skyoragroup.com*",
    "",
    `*Name:* ${f.name}`,
    `*Phone:* ${f.phone}`,
    `*Email:* ${f.email}`,
    `*Interested in:* ${f.interest}`,
    `*Best time to call:* ${f.time}`,
    `*Message:* ${f.message}`,
    `*From:* ${f.page}`,
  ].join("\n");
}

async function fetchWithTimeout(url: string, init: RequestInit = {}) {
  return fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
}

async function sendCloud(lead: Lead) {
  const f = fields(lead);
  const version = process.env.WHATSAPP_API_VERSION || "v21.0";
  const response = await fetchWithTimeout(
    `https://graph.facebook.com/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: recipient(),
        type: "template",
        template: {
          name: process.env.WHATSAPP_TEMPLATE,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [
            {
              type: "body",
              parameters: [f.name, f.phone, f.email, f.interest, f.time, f.message, f.page].map(
                (text) => ({ type: "text", text: param(text) }),
              ),
            },
          ],
        },
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`Cloud API ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }
}

async function sendCallMeBot(lead: Lead) {
  const url = new URL("https://api.callmebot.com/whatsapp.php");
  // CallMeBot documents the number in international format with a leading "+".
  url.searchParams.set("phone", `+${recipient()}`);
  url.searchParams.set("text", leadText(lead));
  url.searchParams.set("apikey", process.env.CALLMEBOT_APIKEY ?? "");
  const response = await fetchWithTimeout(url.toString());
  const body = await response.text();
  // CallMeBot answers 200 with an HTML page even for some failures.
  if (!response.ok || /error|invalid|not allowed/i.test(body)) {
    throw new Error(`CallMeBot ${response.status}: ${body.replace(/<[^>]+>/g, " ").slice(0, 300)}`);
  }
}

/** Resolves when the provider has accepted the message, and throws if every attempt fails. */
export async function sendLeadToWhatsApp(lead: Lead) {
  const provider = whatsappProvider();
  if (!provider) throw new Error("No WhatsApp provider configured");
  const send = provider === "cloud" ? sendCloud : sendCallMeBot;

  let lastError: unknown;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      await send(lead);
      return;
    } catch (error) {
      lastError = error;
      console.error(`[whatsapp] ${provider} attempt ${attempt} failed:`, error);
    }
  }
  throw lastError;
}
