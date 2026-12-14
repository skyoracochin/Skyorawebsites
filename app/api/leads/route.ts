import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validators/lead";
import { hasDatabase } from "@/lib/db/connect";
import { sendLeadToWhatsApp, whatsappProvider } from "@/lib/whatsapp";

/**
 * Public lead capture.
 *
 * Each enquiry is sent straight to the admissions WhatsApp number from the
 * server (lib/whatsapp.ts), and the visitor is never redirected. Phase 3 also
 * persists it to the `Lead` collection. Until MONGODB_URI exists there is nowhere to put an enquiry, so this
 * returns 503 with the phone and WhatsApp details rather than a cheerful
 * success — telling a prospective student their enquiry was received when it
 * was dropped is the one failure mode worth refusing outright.
 */

// No `export const runtime` here: cacheComponents rejects route segment config,
// and the Node runtime is already the default for route handlers.

/** In-memory limiter. Replaced by the Mongo-backed one in Phase 3. */
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimit(key: string) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfter: 0 };
  }

  entry.count += 1;
  if (entry.count > MAX_PER_WINDOW) {
    return { ok: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request));
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Honeypot: a real visitor never sees this field. Accept and drop silently,
  // so the bot learns nothing about what tripped it.
  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  if (whatsappProvider()) {
    try {
      await sendLeadToWhatsApp(parsed.data);
    } catch {
      // Logged inside sendLeadToWhatsApp. Never tell the visitor it went through.
      return NextResponse.json(
        {
          ok: false,
          error:
            "We couldn't send your enquiry just now. Please call or WhatsApp us and we'll pick it up straight away.",
          useDirectChannels: true,
        },
        { status: 502 },
      );
    }
    // TODO (Phase 3): also persist to the Lead collection and record the analytics event.
    return NextResponse.json({ ok: true });
  }

  if (!hasDatabase()) {
    console.warn("[leads] No WhatsApp provider or MONGODB_URI configured — enquiry not delivered.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our enquiry form is not live yet. Please call or WhatsApp us and we'll pick it up straight away.",
        useDirectChannels: true,
      },
      { status: 503 },
    );
  }

  // TODO (Phase 3): persist to the Lead collection, send the admissions email,
  // and record the analytics event.
  return NextResponse.json({ ok: true });
}
