"use client";

import gsap from "gsap";
import { itPage, site } from "@/content/site";
import { itStory } from "@/content/site/itStory";
import { StoryButton } from "@/components/story/primitives";
import { useScene } from "@/components/story/useScene";
import { Texture, Words } from "./parts";

/**
 * Scene 4 — the call to action.
 *
 * Dense diagonal hatching instead of the dots used above, a very large two-weight
 * headline, the counsellor line and the real enquiry routes: the contact page,
 * the course catalogue, and the institute's phone, WhatsApp and email. The
 * bottom of the scene fades into the footer's ground so the page ends in one
 * movement.
 *
 * On desktop the headline is lit word by word as the scene scrolls in, and
 * the hatching settles from slightly enlarged. Not pinned: by this point the
 * page should let go.
 */
export function ITClose() {
  const { close } = itStory;
  const wa = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.defaultMessage)}`;

  const ref = useScene<HTMLElement>((root) => {
    const words = gsap.utils.toArray<HTMLElement>("[data-word]", root);
    gsap.fromTo(
      words,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "top 15%", scrub: 0.5 },
      },
    );
    gsap.fromTo(
      root.querySelector("[data-hatch]"),
      { scale: 1.12 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true },
      },
    );
  });

  const channels = [
    { label: "Call", value: site.phone.display, href: `tel:${site.phone.e164}` },
    { label: "WhatsApp", value: site.whatsapp.display, href: wa, external: true },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section
      ref={ref}
      aria-labelledby="it-close"
      className="bg-ink relative isolate overflow-hidden text-white"
    >
      <div data-hatch className="absolute inset-0 -z-10">
        <Texture pattern="lines" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_55%_at_50%_42%,rgba(45,212,191,0.12),transparent_70%)]"
      />
      {/* Into the footer. */}
      <div
        aria-hidden
        className="to-ground absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent"
      />

      <div className="story:min-h-[calc(100svh-72px)] mx-auto flex max-w-[90rem] flex-col justify-center px-5 py-28 sm:px-10 sm:py-36 lg:px-16">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-white/60 uppercase">
          {close.eyebrow}
        </p>
        <h2
          id="it-close"
          className="font-display mt-6 text-[clamp(3.25rem,11.5vw,11rem)] leading-[0.88] tracking-[-0.045em] uppercase"
        >
          {close.title.map((run, i) => (
            <span key={i} className="block">
              <Words runs={[run]} />
            </span>
          ))}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/20 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            {itPage.cta.body}
          </p>
          <div className="flex flex-wrap gap-3">
            <StoryButton href={close.primary.href}>{close.primary.label}</StoryButton>
            <StoryButton href={close.secondary.href} tone="light">
              {close.secondary.label}
            </StoryButton>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-px sm:grid-cols-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-h-16 flex-col justify-center border-t border-white/15 py-3 hover:border-[var(--color-story-bright)] sm:pr-6"
              >
                <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/50 uppercase">
                  {c.label}
                </span>
                <span className="mt-1 text-base break-all text-white/90 group-hover:text-white">
                  {c.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
