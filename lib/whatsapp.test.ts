import { afterEach, describe, expect, it, vi } from "vitest";
import { leadText, sendLeadToWhatsApp, whatsappProvider } from "./whatsapp";
import type { Lead } from "./validators/lead";

const lead: Lead = {
  name: "Asha Menon",
  phone: "98470 12345",
  email: "asha@example.com",
  interest: "aviation",
  preferredTime: "weekday\nevenings",
  message: "",
  source: "contact",
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("whatsapp lead delivery", () => {
  it("has no provider without env vars", () => {
    vi.stubEnv("WHATSAPP_CLOUD_TOKEN", "");
    vi.stubEnv("CALLMEBOT_APIKEY", "");
    expect(whatsappProvider()).toBeNull();
  });

  it("formats every field", () => {
    const text = leadText(lead);
    expect(text).toContain("Asha Menon");
    expect(text).toContain("98470 12345");
    expect(text).toContain("Aviation");
    expect(text).toContain("Contact page");
  });

  it("sends a Cloud API template to the site number with clean parameters", async () => {
    vi.stubEnv("WHATSAPP_CLOUD_TOKEN", "t");
    vi.stubEnv("WHATSAPP_PHONE_NUMBER_ID", "123");
    vi.stubEnv("WHATSAPP_TEMPLATE", "new_lead");
    vi.stubEnv("WHATSAPP_LEAD_TO", "");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await sendLeadToWhatsApp(lead);

    const body = JSON.parse(fetchMock.mock.calls[0]![1].body);
    expect(body.to).toBe("918129781624");
    const params = body.template.components[0].parameters.map((p: { text: string }) => p.text);
    expect(params).toHaveLength(7);
    expect(params[4]).toBe("weekday evenings");
    expect(params[5]).toBe("-");
  });

  it("retries once, then throws so the visitor is never told it was sent", async () => {
    vi.stubEnv("WHATSAPP_CLOUD_TOKEN", "");
    vi.stubEnv("CALLMEBOT_APIKEY", "k");
    const fetchMock = vi.fn().mockResolvedValue(new Response("APIKey is invalid", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(sendLeadToWhatsApp(lead)).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
