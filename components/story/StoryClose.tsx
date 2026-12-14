import { Label, StoryButton } from "./primitives";

/**
 * The close: a Skyora-blue call to action.
 *
 * The photo credits the Creative Commons licences require live on /credits,
 * linked from the footer on every page.
 */
export type CloseData = {
  headline: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

export function StoryClose({ cta, label }: { cta: CloseData; label: string }) {
  return (
    <section aria-labelledby="aviation-cta" className="bg-story text-white">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-40">
        <Label className="text-white/70">{label}</Label>
        <h2
          id="aviation-cta"
          className="font-display mt-6 text-[clamp(3rem,10vw,10rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase"
        >
          {cta.headline}
        </h2>
        <div className="mt-10 flex flex-col gap-8 border-t border-white/25 pt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">{cta.body}</p>
          <div className="flex flex-wrap gap-3">
            <StoryButton href={cta.primary.href} tone="white">
              {cta.primary.label}
            </StoryButton>
            <StoryButton href={cta.secondary.href} tone="light">
              {cta.secondary.label}
            </StoryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
