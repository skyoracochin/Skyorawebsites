import type { ReactNode } from "react";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";

/**
 * Shared shell for /privacy and /terms.
 *
 * Long-form legal copy needs a narrower measure and a clear heading rhythm than
 * the marketing pages, so it gets its own typography rather than reusing
 * `Section`.
 */
export function LegalPage({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow="LEGAL" title={title} lead={lead}>
        <p className="label-mono">Last updated {updated}</p>
      </PageHeader>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="[&_h2]:font-display max-w-3xl space-y-10 [&_a]:text-teal-300 [&_a:hover]:underline [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_li]:leading-relaxed [&_p]:leading-relaxed [&_p]:text-[var(--color-muted)] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-[var(--color-muted)]">
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
