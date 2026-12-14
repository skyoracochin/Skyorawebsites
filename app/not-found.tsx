import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/site/Container";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * 404.
 *
 * Lives at the app root rather than inside the (site) group so it also catches
 * unmatched routes outside it — which means it renders without the site chrome,
 * and carries its own way back.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center py-24 text-center">
      <Container className="max-w-2xl">
        <p className="label-mono text-amber-300">LOST IN THE VOID</p>

        <p
          aria-hidden
          className="font-display text-gradient-brand mt-6 text-[clamp(5rem,22vw,13rem)] leading-none font-semibold tracking-tighter"
        >
          404
        </p>

        <h1 className="font-display mt-4 text-[clamp(1.75rem,5vw,2.75rem)] font-semibold tracking-tight">
          This page never took off.
        </h1>

        <p className="text-muted mx-auto mt-5 max-w-md leading-relaxed">
          The link is broken or the page has moved. Everything below is still where it should be.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/courses" variant="secondary" size="lg">
            Browse courses
          </ButtonLink>
        </div>

        <nav aria-label="Site" className="mt-14">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted inline-flex min-h-7 min-w-7 items-center justify-center text-sm hover:text-amber-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </main>
  );
}
