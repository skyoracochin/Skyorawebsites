"use client";

import { site } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/utils";

/**
 * Persistent WhatsApp and Call buttons, as on the legacy site.
 *
 * Both are real anchors so they work without JS and are keyboard reachable. The
 * click handler only fires analytics — it never gates the navigation.
 *
 * TODO (Phase 2): swap the console call for the /api/analytics beacon once the
 * AnalyticsEvent collection exists.
 */
export function FloatingContacts() {
  const track = (type: "whatsapp_click" | "call_click") => {
    if (process.env.NODE_ENV === "development") console.debug(`[analytics] ${type}`);
  };

  return (
    <div className="fixed right-3 bottom-3 z-30 flex flex-col gap-2 sm:right-6 sm:bottom-6 sm:gap-3">
      <a
        href={whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage)}
        onClick={() => track("whatsapp_click")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Skyora on WhatsApp at ${site.whatsapp.display}`}
        className="bg-raised/90 grid h-11 w-11 place-items-center rounded-full border border-teal-400/50 text-teal-300 backdrop-blur-md transition-colors hover:border-teal-400 hover:bg-teal-400/10 sm:h-12 sm:w-12"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="h-5.5 w-5.5 fill-current">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.5-.86-2.96-1.32-4.8-4.44-4.95-4.64-.15-.2-1.17-1.6-1.17-3.05 0-1.45.75-2.16 1.02-2.46.27-.3.58-.37.78-.37.2 0 .4 0 .58.01.18.01.44-.07.68.53.24.6.83 2.04.9 2.19.07.15.12.32.02.51-.1.2-.34.5-.53.73-.2.24-.3.31-.17.6.14.3.63 1.26 1.4 2.03.98.98 1.8 1.3 2.1 1.44.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.24.66-.14.26.1 1.67.79 1.95.93.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      </a>
      <a
        href={telHref(site.phone.e164)}
        onClick={() => track("call_click")}
        aria-label={`Call Skyora on ${site.phone.display}`}
        className="text-void grid h-11 w-11 place-items-center rounded-full bg-amber-400 transition-colors hover:bg-amber-300 sm:h-12 sm:w-12"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-current">
          <path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1.1l-1.9 1.9Z" />
        </svg>
      </a>
    </div>
  );
}
