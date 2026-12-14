/**
 * Skyora legacy-site scraper.
 *
 * The outgoing skyoragroup.com blocks crawlers in robots.txt. The site owner
 * authorised this one-off, first-party extraction from their own machine so the
 * content can be migrated into the new build; it is not a third-party crawl.
 * It runs single-threaded with a polite delay and a real browser UA.
 *
 *   npm run scrape                 # crawl, download images
 *   npm run scrape -- --no-images  # text only
 *   npm run scrape -- --max 10     # cap pages
 *
 * Writes, under content/migration/:
 *   <slug>.json        per-page structured content
 *   _extracted.json    harvested facts (NAP, socials, courses, stats, people)
 *   _redirects.json    old URL -> new route map for next.config redirects()
 *   _summary.md        human-readable report
 *   images/            downloaded media
 */
import { chromium, type Browser, type Page } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { Readable } from "node:stream";

const ORIGIN = (process.env.LEGACY_SITE_URL ?? "https://skyoragroup.com").replace(/\/$/, "");
const OUT_DIR = path.join(process.cwd(), "content", "migration");
const IMG_DIR = path.join(OUT_DIR, "images");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const args = process.argv.slice(2);
const DOWNLOAD_IMAGES = !args.includes("--no-images");
const MAX_PAGES = Number(args[args.indexOf("--max") + 1]) || 40;
const DELAY_MS = 600;

/** Old path -> new route. Anything unmapped is reported, never guessed silently. */
const ROUTE_MAP: Record<string, string> = {
  "/": "/",
  "/home": "/",
  "/index.html": "/",
  "/aviation": "/aviation",
  "/it": "/it",
  "/it-courses": "/it",
  "/aviation-courses": "/aviation",
  "/courses": "/courses",
  "/placements": "/placements",
  "/placement": "/placements",
  "/achievements": "/achievements",
  "/mentorship": "/mentorship",
  "/mentors": "/mentorship",
  "/certifications": "/certifications",
  "/certification": "/certifications",
  "/about": "/about",
  "/about-us": "/about",
  "/contact": "/contact",
  "/contact-us": "/contact",
  "/admission": "/admissions",
  "/admissions": "/admissions",
  "/apply": "/admissions/apply",
  "/gallery": "/achievements",
  "/blog": "/blog",
  "/privacy": "/privacy",
  "/privacy-policy": "/privacy",
  "/terms": "/terms",
  // Legacy IT programme pages become course detail routes.
  "/it/artificial-intelligence": "/courses/artificial-intelligence",
  "/it/machine-learning": "/courses/machine-learning",
  "/it/data-science": "/courses/data-science",
  "/it/data-analytics": "/courses/data-analytics",
  "/it/full-stack-development": "/courses/full-stack-development",
  "/it/cyber-security": "/courses/cyber-security",
  "/it/mobile-app-development": "/courses/mobile-app-development",
};

type SectionBlock = {
  heading: string | null;
  headingLevel: number | null;
  paragraphs: string[];
  listItems: string[];
};

type ImageRef = {
  src: string;
  alt: string;
  localPath: string | null;
  width: number | null;
  height: number | null;
};

type PageRecord = {
  oldUrl: string;
  oldPath: string;
  newRoute: string | null;
  httpStatus: number | null;
  title: string;
  metaDescription: string;
  h1: string[];
  headings: { level: number; text: string }[];
  sections: SectionBlock[];
  images: ImageRef[];
  internalLinks: string[];
  externalLinks: string[];
  tels: string[];
  mailtos: string[];
  whatsapps: string[];
  wordCount: number;
  rawText: string;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "index";

const pathToSlug = (p: string) => slugify(p === "/" ? "index" : p);

async function extractPage(page: Page, url: string): Promise<PageRecord> {
  const response = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });

  // Many marketing templates reveal content on scroll; force everything visible.
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let y = 0;
      const step = () => {
        y += window.innerHeight;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 80);
        else {
          window.scrollTo(0, 0);
          setTimeout(resolve, 200);
        }
      };
      step();
    });
  });

  const data = await page.evaluate(() => {
    const clean = (t: string | null | undefined) => (t ?? "").replace(/\s+/g, " ").trim();
    const visible = (el: Element) => {
      const s = window.getComputedStyle(el);
      return s.display !== "none" && s.visibility !== "hidden";
    };

    document.querySelectorAll("script,style,noscript,svg,iframe").forEach((el) => el.remove());

    const headings = [...document.querySelectorAll("h1,h2,h3,h4")]
      .filter(visible)
      .map((el) => ({ level: Number(el.tagName[1]), text: clean(el.textContent) }))
      .filter((h) => h.text.length > 0);

    // Walk headings in document order and attach the content that follows each.
    const sections: {
      heading: string | null;
      headingLevel: number | null;
      paragraphs: string[];
      listItems: string[];
    }[] = [];
    const nodes = [...document.querySelectorAll("h1,h2,h3,h4,p,li,blockquote")].filter(visible);
    let current = {
      heading: null as string | null,
      headingLevel: null as number | null,
      paragraphs: [] as string[],
      listItems: [] as string[],
    };
    for (const el of nodes) {
      const text = clean(el.textContent);
      if (!text) continue;
      if (/^H[1-4]$/.test(el.tagName)) {
        if (current.heading || current.paragraphs.length || current.listItems.length)
          sections.push(current);
        current = {
          heading: text,
          headingLevel: Number(el.tagName[1]),
          paragraphs: [],
          listItems: [],
        };
      } else if (el.tagName === "LI") {
        if (!current.listItems.includes(text)) current.listItems.push(text);
      } else if (!current.paragraphs.includes(text) && text.length > 1) {
        current.paragraphs.push(text);
      }
    }
    if (current.heading || current.paragraphs.length || current.listItems.length)
      sections.push(current);

    const images = [...document.querySelectorAll("img")]
      .map((img) => ({
        src: img.currentSrc || img.src,
        alt: clean(img.getAttribute("alt")),
        width: img.naturalWidth || null,
        height: img.naturalHeight || null,
      }))
      .filter((i) => i.src && !i.src.startsWith("data:"));

    // CSS background images carry a lot of the hero art on template sites.
    const bgImages = [...document.querySelectorAll("*")]
      .map((el) => window.getComputedStyle(el).backgroundImage)
      .filter((v) => v && v !== "none")
      .flatMap((v) => [...v.matchAll(/url\(["']?(.*?)["']?\)/g)].map((m) => m[1] ?? ""))
      .filter((u) => u && !u.startsWith("data:"))
      .map((src) => ({ src, alt: "", width: null, height: null }));

    const anchors = [...document.querySelectorAll("a[href]")].map(
      (a) => (a as HTMLAnchorElement).href,
    );

    return {
      title: clean(document.title),
      metaDescription: clean(
        document.querySelector('meta[name="description"]')?.getAttribute("content"),
      ),
      h1: [...document.querySelectorAll("h1")]
        .filter(visible)
        .map((el) => clean(el.textContent))
        .filter(Boolean),
      headings,
      sections,
      images: [...images, ...bgImages],
      anchors,
      rawText: clean(document.body.innerText),
    };
  });

  // The legacy site serves absolute hrefs on the www host, so compare on the
  // registrable host with any www. prefix stripped — otherwise its own nav
  // reads as external and the crawl stops at the homepage.
  const sameHost = (h: string) =>
    h.replace(/^www\./, "") === new URL(ORIGIN).hostname.replace(/^www\./, "");
  const internal = new Set<string>();
  const external = new Set<string>();
  const tels = new Set<string>();
  const mailtos = new Set<string>();
  const whatsapps = new Set<string>();

  for (const href of data.anchors) {
    if (href.startsWith("tel:")) tels.add(href.slice(4).trim());
    else if (href.startsWith("mailto:")) mailtos.add(href.slice(7).trim());
    else if (/wa\.me|api\.whatsapp\.com|web\.whatsapp\.com/.test(href)) whatsapps.add(href);
    else if (/^https?:/.test(href)) {
      try {
        const u = new URL(href);
        if (sameHost(u.hostname)) internal.add(u.pathname.replace(/\/$/, "") || "/");
        else external.add(href.split("#")[0] ?? href);
      } catch {
        /* malformed href on the old site — ignore */
      }
    }
  }

  const oldPath = new URL(url).pathname.replace(/\/$/, "") || "/";
  const seen = new Set<string>();
  const images: ImageRef[] = [];
  for (const img of data.images) {
    const src = new URL(img.src, url).toString();
    if (seen.has(src)) continue;
    seen.add(src);
    images.push({ ...img, src, localPath: null });
  }

  return {
    oldUrl: url,
    oldPath,
    newRoute: ROUTE_MAP[oldPath] ?? null,
    httpStatus: response?.status() ?? null,
    title: data.title,
    metaDescription: data.metaDescription,
    h1: data.h1,
    headings: data.headings,
    sections: data.sections,
    images,
    internalLinks: [...internal].sort(),
    externalLinks: [...external].sort(),
    tels: [...tels],
    mailtos: [...mailtos],
    whatsapps: [...whatsapps],
    wordCount: data.rawText.split(/\s+/).filter(Boolean).length,
    rawText: data.rawText,
  };
}

async function downloadImages(records: PageRecord[]) {
  const failures: string[] = [];
  const done = new Map<string, string>();
  for (const rec of records) {
    for (const img of rec.images) {
      const cached = done.get(img.src);
      if (cached) {
        img.localPath = cached;
        continue;
      }
      try {
        const url = new URL(img.src);
        const base = path.basename(url.pathname) || "image";
        const ext = path.extname(base) || ".jpg";
        const name = `${slugify(base.replace(ext, ""))}-${done.size}${ext}`;
        const res = await fetch(img.src, { headers: { "user-agent": UA, referer: ORIGIN } });
        if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
        const dest = path.join(IMG_DIR, name);
        await pipeline(
          Readable.fromWeb(res.body as Parameters<typeof Readable.fromWeb>[0]),
          createWriteStream(dest),
        );
        const rel = `images/${name}`;
        img.localPath = rel;
        done.set(img.src, rel);
      } catch (err) {
        failures.push(`${img.src} — ${(err as Error).message}`);
      }
    }
  }
  return { count: done.size, failures };
}

/** Pull the facts we need for SiteSettings and the CMS out of the raw text. */
function harvest(records: PageRecord[]) {
  const allText = records.map((r) => r.rawText).join("\n");
  const uniq = <T>(a: T[]) => [...new Set(a)];

  const phones = uniq([
    ...records.flatMap((r) => r.tels),
    ...(allText.match(/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/g) ?? []),
  ]).map((s) => s.replace(/[\s-]/g, ""));

  const emails = uniq([
    ...records.flatMap((r) => r.mailtos),
    ...(allText.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/g) ?? []),
  ]).map((s) => s.toLowerCase());

  const socialHosts =
    /facebook\.com|instagram\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com|threads\.net/;
  const socials = uniq(records.flatMap((r) => r.externalLinks).filter((l) => socialHosts.test(l)));
  const maps = uniq(
    records
      .flatMap((r) => r.externalLinks)
      .filter((l) => /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(l)),
  );

  // Stats: "500+ students placed" style phrases.
  const stats = uniq(
    (
      allText.match(
        /\d[\d,]*\s*(?:\+|%)?\s*(?:[A-Za-z]+\s+){0,3}(?:students?|placements?|partners?|batches?|companies|hiring|trained|years?)/gi,
      ) ?? []
    ).map((s) => s.replace(/\s+/g, " ").trim()),
  );

  // Candidate course names from headings and list items across course pages.
  const courseWords =
    /cabin crew|air hostess|ground staff|ground handling|airport (?:operations|management|ground)|aviation|travel (?:and|&) tourism|hospitality|full[- ]stack|web development|python|java|data (?:science|analytics)|digital marketing|ui\/?ux|software testing|cyber ?security|cloud|devops|flutter|react|mern|graphic design/i;
  const courseCandidates = uniq(
    records
      .flatMap((r) => [...r.headings.map((h) => h.text), ...r.sections.flatMap((s) => s.listItems)])
      .filter((t) => t.length < 90 && courseWords.test(t)),
  );

  const durations = uniq(
    (allText.match(/\d+\s*(?:-|to)?\s*\d*\s*(?:months?|weeks?|days?|years?)/gi) ?? []).map((s) =>
      s.trim(),
    ),
  );

  const certWords =
    /iata|cabin crew certification|certified|certification|aws|microsoft|google|cisco|comptia|nsdc|skill india/i;
  const certCandidates = uniq(
    records
      .flatMap((r) => [...r.headings.map((h) => h.text), ...r.sections.flatMap((s) => s.listItems)])
      .filter((t) => t.length < 90 && certWords.test(t)),
  );

  // Addresses: lines mentioning Kochi/Ernakulam/Kerala plus a PIN.
  const addressLines = uniq(
    (
      allText.match(/[^.|\n]{10,160}?(?:Kochi|Cochin|Ernakulam|Kerala)[^.|\n]{0,80}?\d{6}/gi) ?? []
    ).map((s) => s.replace(/\s+/g, " ").trim()),
  );

  return {
    phones,
    emails,
    whatsapps: uniq(records.flatMap((r) => r.whatsapps)),
    socials,
    mapLinks: maps,
    addressCandidates: addressLines,
    statCandidates: stats,
    courseCandidates,
    durationMentions: durations,
    certificationCandidates: certCandidates,
    externalLinks: uniq(records.flatMap((r) => r.externalLinks)),
  };
}

async function main() {
  await mkdir(IMG_DIR, { recursive: true });

  let browser: Browser | undefined;
  const records: PageRecord[] = [];
  const errors: string[] = [];

  try {
    browser = await chromium.launch();
    const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();

    // tsx/esbuild compiles this file with `keepNames`, which wraps functions in
    // a `__name(...)` helper. That helper does not exist inside the browser, so
    // every page.evaluate body would throw. Provide an identity shim.
    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__name = (fn: unknown) => fn;
    });

    const queue: string[] = [`${ORIGIN}/`];
    const visited = new Set<string>();

    while (queue.length && visited.size < MAX_PAGES) {
      const url = queue.shift();
      if (!url) break;
      const key = new URL(url).pathname.replace(/\/$/, "") || "/";
      if (visited.has(key)) continue;
      visited.add(key);

      process.stdout.write(`  -> ${key} ... `);
      try {
        const rec = await extractPage(page, url);
        records.push(rec);
        console.log(`${rec.wordCount} words, ${rec.images.length} images`);
        for (const link of rec.internalLinks) {
          if (!visited.has(link) && !/\.(pdf|jpg|png|zip|docx?)$/i.test(link))
            queue.push(`${ORIGIN}${link}`);
        }
      } catch (err) {
        console.log(`FAILED (${(err as Error).message})`);
        errors.push(`${url} — ${(err as Error).message}`);
      }
      await new Promise((r) => setTimeout(r, DELAY_MS));
    }
  } finally {
    await browser?.close();
  }

  if (!records.length) {
    console.error("\nNo pages captured. Is the legacy site reachable?");
    process.exitCode = 1;
    return;
  }

  let imageResult = { count: 0, failures: [] as string[] };
  if (DOWNLOAD_IMAGES) {
    console.log("\nDownloading images...");
    imageResult = await downloadImages(records);
    console.log(`  ${imageResult.count} saved, ${imageResult.failures.length} failed`);
  }

  for (const rec of records) {
    await writeFile(
      path.join(OUT_DIR, `${pathToSlug(rec.oldPath)}.json`),
      JSON.stringify(rec, null, 2),
    );
  }

  const extracted = harvest(records);
  await writeFile(path.join(OUT_DIR, "_extracted.json"), JSON.stringify(extracted, null, 2));

  const redirects = records.map((r) => ({
    from: r.oldPath,
    to: r.newRoute,
    permanent: true,
    needsReview: r.newRoute === null,
  }));
  await writeFile(path.join(OUT_DIR, "_redirects.json"), JSON.stringify(redirects, null, 2));

  const summary = [
    `# Legacy site extraction — ${new Date().toISOString().slice(0, 10)}`,
    ``,
    `Source: ${ORIGIN}  ·  ${records.length} pages  ·  ${imageResult.count} images`,
    ``,
    `| Old path | New route | Words | Images | Title |`,
    `| --- | --- | --- | --- | --- |`,
    ...records.map(
      (r) =>
        `| ${r.oldPath} | ${r.newRoute ?? "**unmapped**"} | ${r.wordCount} | ${r.images.length} | ${r.title} |`,
    ),
    ``,
    `## Harvested facts`,
    ...Object.entries(extracted).map(
      ([k, v]) =>
        `- **${k}** (${(v as unknown[]).length}): ${(v as string[]).slice(0, 8).join(" · ") || "—"}`,
    ),
    ``,
    ...(errors.length ? [`## Page errors`, ...errors.map((e) => `- ${e}`), ``] : []),
    ...(imageResult.failures.length
      ? [`## Image failures`, ...imageResult.failures.slice(0, 20).map((e) => `- ${e}`), ``]
      : []),
  ].join("\n");
  await writeFile(path.join(OUT_DIR, "_summary.md"), summary);

  console.log(
    `\nWrote ${records.length} page files + _extracted.json, _redirects.json, _summary.md`,
  );
}

void main();
