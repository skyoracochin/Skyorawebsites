import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

/**
 * robots.txt
 *
 * The outgoing site blocked crawlers entirely, which is why none of its pages
 * ranked. This one allows everything except the admin dashboard and the API.
 *
 * AI search and assistant crawlers are welcomed by name as well as by the
 * wildcard, so being cited in AI answers (ChatGPT search, Perplexity, Google AI
 * Overviews, Claude, Bing Copilot) is an explicit choice, not an accident.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin", "/api"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_CRAWLERS, allow: "/", disallow },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
