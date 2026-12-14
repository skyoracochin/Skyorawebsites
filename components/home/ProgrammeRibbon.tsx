"use client";

import type { ReactNode } from "react";
import { useRibbon, type RibbonOptions } from "@/components/story/useRibbon";

/**
 * The homepage's programme gallery: portrait course cards on a curved ribbon
 * that settles into a grid (see `useRibbon`). On phones and with reduced
 * motion it is a swipeable, snapping row.
 *
 * `children` are `<li data-card>` items rendered by the server.
 */

const OPTIONS: RibbonOptions = {
  ratio: 0.8,
  widthFrac: 0.2,
  cols: { md: 3, lg: 5 },
  revealHead: true,
};

export function ProgrammeRibbon({ header, children }: { header: ReactNode; children: ReactNode }) {
  const ref = useRibbon<HTMLDivElement>(OPTIONS);
  return (
    <div ref={ref}>
      <div
        data-stage
        className="stack:relative stack:h-[calc(100svh-4rem)] lg:stack:h-[calc(100svh-4.5rem)] stack:overflow-hidden stack:py-0 pt-20 pb-6"
      >
        <div
          data-ribbon-head
          className="stack:pointer-events-none stack:absolute stack:inset-x-0 stack:top-0 stack:z-10 stack:pt-8"
        >
          {header}
        </div>
        <ol className="stack:block stack:h-full stack:snap-none stack:overflow-visible stack:px-0 stack:pb-0 stack:[perspective:1700px] stack:[transform-style:preserve-3d] flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-2 sm:px-8 [&::-webkit-scrollbar]:hidden">
          {children}
        </ol>
      </div>
    </div>
  );
}
