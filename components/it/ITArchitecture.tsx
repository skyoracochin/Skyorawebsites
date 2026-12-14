"use client";

import Link from "next/link";
import gsap from "gsap";
import { itCourses, itPage } from "@/content/site";
import type { Course } from "@/content/site/types";
import { itShortTitles, itStack, itStory, itTracks } from "@/content/site/itStory";
import { useScene } from "@/components/story/useScene";
import { cn } from "@/lib/utils";
import { Kicker, Texture, Words } from "./parts";

/**
 * Scene 2 — the department drawn as a system.
 *
 * Beginner → two tracks → the programmes → portfolio and STED certificate →
 * placement cell → hireable. On desktop the scene pins and is built by scroll:
 * each stage reveals its nodes, draws the connectors into them and becomes the
 * active stage, while the readout beside the diagram explains that stage from
 * the course records. Scrolling back un-builds it.
 *
 * Geometry lives in one 1200×640 coordinate space: connectors are SVG paths in
 * that viewBox, nodes are HTML boxes positioned as percentages of it, so the
 * two always line up at any size. Text inside the diagram scales with the
 * diagram (container query units) and never drops below 10px.
 *
 * Without the `story:` media the diagram is shown complete (tablet and up) and
 * the stages follow as a plain list.
 */

const VB = { w: 1200, h: 640 };
const NODE_H = 56;

type Node = { id: string; x: number; y: number; w: number; label: string; sub: string };
type Edge = [from: string, to: string];
type Step = {
  reveal: string[];
  edges: Edge[];
  active: string[];
  kicker: string;
  title: string;
  body: string;
  facts?: string[];
  tools?: string[];
  href?: string;
};

const hasDuration = (c: Course) => !c.duration.startsWith("TODO");

function model() {
  const a = itStory.architecture;
  const opp = itPage.opportunities.items;
  const bySlug = (slug: string) => itCourses.find((c) => c.slug === slug);

  const nodes: Node[] = [
    { id: "start", x: 70, y: 340, w: 120, label: a.start.label, sub: a.start.sub },
  ];
  const steps: Step[] = [
    {
      reveal: ["start", "col-0"],
      edges: [],
      active: ["start"],
      kicker: "Start",
      title: a.start.title,
      body: a.start.body,
    },
  ];

  // Programme rows are 80 apart, centred on the diagram's middle (y 340); each
  // track sits level with the middle of its own programmes.
  const rows = itTracks.reduce((sum, t) => sum + t.slugs.length, 0);
  const row0 = 340 - ((rows - 1) * 80) / 2;
  let rowsBefore = 0;
  const trackY = itTracks.map((t) => {
    const y = row0 + (rowsBefore + (t.slugs.length - 1) / 2) * 80;
    rowsBefore += t.slugs.length;
    return y;
  });
  itTracks.forEach((t, i) =>
    nodes.push({
      id: t.id,
      x: 262,
      y: trackY[i]!,
      w: 150,
      label: t.title,
      sub: `${t.slugs.length} programmes`,
    }),
  );
  steps.push({
    reveal: [...itTracks.map((t) => t.id), "col-1"],
    edges: itTracks.map((t) => ["start", t.id] as Edge),
    active: itTracks.map((t) => t.id),
    kicker: "Tracks",
    title: a.tracks.title,
    body: a.tracks.body,
  });

  const courseIds: string[] = [];
  let row = 0;
  for (const track of itTracks) {
    track.slugs.forEach((slug, i) => {
      const course = bySlug(slug);
      if (!course) return;
      const id = `course-${slug}`;
      courseIds.push(id);
      const facts = [
        ...(hasDuration(course) ? [course.duration] : []),
        `${course.syllabus.length} modules`,
      ];
      nodes.push({
        id,
        x: 505,
        y: row0 + row++ * 80,
        w: 210,
        label: itShortTitles[slug] ?? course.title,
        sub: facts.join(" · "),
      });
      steps.push({
        reveal: [id, ...(i === 0 && track === itTracks[0] ? ["col-2"] : [])],
        edges: [[track.id, id]],
        active: [id],
        kicker: `${track.title} · ${String(i + 1).padStart(2, "0")}`,
        title: course.title,
        body: course.shortDescription,
        facts,
        tools: itStack[slug],
        href: `/courses/${slug}`,
      });
    });
  }

  nodes.push(
    { id: "portfolio", x: 768, y: 250, w: 160, label: a.portfolio.label, sub: a.portfolio.sub },
    {
      id: "certificate",
      x: 768,
      y: 430,
      w: 160,
      label: a.certificate.label,
      sub: a.certificate.sub,
    },
    { id: "placement", x: 958, y: 340, w: 142, label: a.placement.label, sub: a.placement.sub },
    { id: "hired", x: 1123, y: 340, w: 130, label: a.hired.label, sub: a.hired.sub },
  );
  steps.push(
    {
      reveal: ["portfolio", "col-3"],
      edges: courseIds.map((id) => [id, "portfolio"] as Edge),
      active: ["portfolio"],
      kicker: "Outcome",
      title: a.portfolio.title,
      body: a.portfolio.body,
    },
    {
      reveal: ["certificate"],
      edges: courseIds.map((id) => [id, "certificate"] as Edge),
      active: ["certificate"],
      kicker: "Outcome",
      title: a.certificate.title,
      body: opp[2]!.body,
    },
    {
      reveal: ["placement", "col-4"],
      edges: [
        ["portfolio", "placement"],
        ["certificate", "placement"],
      ],
      active: ["placement"],
      kicker: "Placement",
      title: a.placement.title,
      body: opp[1]!.body,
    },
    {
      reveal: ["hired", "col-5"],
      edges: [["placement", "hired"]],
      active: ["hired"],
      kicker: opp[3]!.title,
      title: a.hired.title,
      body: opp[3]!.body,
    },
  );

  return { nodes, steps };
}

const COLUMNS = ["Start", "Tracks", "Programmes", "Outcomes", "Placement", "Hired"];
const COLUMN_X = [70, 262, 505, 768, 958, 1123];

function edgePath(nodes: Map<string, Node>, [from, to]: Edge) {
  const a = nodes.get(from)!;
  const b = nodes.get(to)!;
  const x1 = a.x + a.w / 2;
  const x2 = b.x - b.w / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${x2} ${b.y}`;
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function ITArchitecture() {
  const { architecture } = itStory;
  const { nodes, steps } = model();
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const edges = steps.flatMap((s, i) => s.edges.map((e) => ({ edge: e, step: i })));

  const ref = useScene<HTMLElement>((root) => {
    const q = <E extends Element>(sel: string) => gsap.utils.toArray<E>(sel, root);
    const nodeEls = q<HTMLElement>("[data-node]");
    const colEls = q<HTMLElement>("[data-col]");
    const edgeEls = q<SVGPathElement>("[data-edge]");
    const readouts = q<HTMLElement>("[data-readout]");
    const counter = root.querySelector<HTMLElement>("[data-counter]");
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    const n = steps.length;

    const byId = (id: string) => [...nodeEls, ...colEls].find((el) => el.dataset.id === id);

    gsap.set([...nodeEls, ...colEls], { autoAlpha: 0 });
    gsap.set(edgeEls, { strokeDasharray: 1, strokeDashoffset: 1 });

    let current = -1;
    const show = (i: number) => {
      if (i === current) return;
      current = i;
      const step = steps[i]!;
      for (const el of nodeEls) {
        el.dataset.on = String(step.active.includes(el.dataset.id!));
      }
      for (const el of edgeEls) el.dataset.on = String(Number(el.dataset.step) === i);
      readouts.forEach((el, k) => {
        el.dataset.on = String(k === i);
        el.inert = k !== i;
      });
      if (counter) {
        counter.textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
    };

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate() {
        const t = tl.time();
        show(Math.min(n - 1, Math.max(0, Math.floor(t))));
        if (bar) bar.style.transform = `scaleX(${Math.min(1, t / n)})`;
      },
      scrollTrigger: {
        trigger: root.querySelector("[data-pin]"),
        start: "top top+=72",
        end: `+=${n * 28}%`,
        pin: true,
        scrub: 0.5,
      },
    });

    steps.forEach((step, i) => {
      const els = step.reveal.map(byId).filter(Boolean) as HTMLElement[];
      // Connectors draw first, then the boxes they lead to land on them.
      const stepEdges = edgeEls.filter((el) => Number(el.dataset.step) === i);
      if (stepEdges.length) {
        tl.to(stepEdges, { strokeDashoffset: 0, duration: 0.45, stagger: 0.03 }, i);
      }
      // The first stage is on screen before any scrolling.
      if (i === 0) return gsap.set(els, { autoAlpha: 1 });
      tl.fromTo(
        els,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
        i + 0.35,
      );
    });
    // A beat on the finished system before the scene lets go.
    tl.to({}, { duration: 0.8 }, n);
    show(0);

    return () => {
      for (const el of [...nodeEls, ...edgeEls, ...readouts]) delete el.dataset.on;
      for (const el of readouts) el.inert = false;
    };
  });

  return (
    <section
      ref={ref}
      id="architecture"
      aria-labelledby="architecture-title"
      className="bg-ink relative isolate text-white"
    >
      <Texture />
      <div
        data-pin
        className="story:h-[calc(100svh-72px)] story:py-[4vh] story:grid-cols-[minmax(17rem,0.34fr)_1fr] story:gap-12 mx-auto grid max-w-[90rem] grid-cols-1 gap-10 px-5 py-24 sm:px-10 sm:py-28 lg:px-16"
      >
        {/* Left: title, then the readout for the active stage. */}
        <div className="story:justify-between flex flex-col">
          <div>
            <Kicker index={architecture.index}>{architecture.kicker}</Kicker>
            <h2
              id="architecture-title"
              className="font-display story:text-[min(2.5vw,5.4vh,2.3rem)] mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] tracking-[-0.035em] uppercase"
            >
              {architecture.title.map((run, i) => (
                <span key={i} className="block">
                  <Words runs={[run]} />
                </span>
              ))}
            </h2>
          </div>

          <div className="story:block relative mt-10 hidden min-h-[15rem] flex-1">
            {steps.map((step, i) => (
              <article
                key={i}
                data-readout
                className="absolute inset-x-0 bottom-0 translate-y-3 opacity-0 transition-[opacity,translate] duration-500 data-[on=true]:translate-y-0 data-[on=true]:opacity-100"
              >
                <StageText step={step} />
              </article>
            ))}
          </div>

          <div className="story:flex mt-6 hidden items-center gap-4">
            <span
              data-counter
              className="font-mono text-xs tracking-[0.18em] text-white/60 tabular-nums"
            >
              01 / {String(steps.length).padStart(2, "0")}
            </span>
            <span className="relative h-px flex-1 bg-white/15">
              <span
                data-bar
                className="bg-story-bright absolute inset-0 origin-left"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          </div>
        </div>

        {/* Right: the diagram. Sized by height on desktop so the scene fits one screen. */}
        <div className="story:flex hidden items-center justify-center md:flex">
          <div
            className="@container relative w-full"
            style={{
              aspectRatio: `${VB.w} / ${VB.h}`,
              maxWidth: `calc((100svh - 72px - 8vh) * ${VB.w / VB.h})`,
            }}
          >
            {/* Column guides and their labels. */}
            {COLUMNS.map((label, i) => (
              <div
                key={label}
                data-col
                data-id={`col-${i}`}
                className="absolute top-0 bottom-0 -translate-x-1/2"
                style={{ left: pct(COLUMN_X[i]!, VB.w) }}
              >
                <p className="text-center font-mono text-[max(9px,0.85cqw)] tracking-[0.2em] whitespace-nowrap text-white/40 uppercase">
                  {label}
                </p>
                <span
                  aria-hidden
                  className="absolute top-[6%] bottom-0 left-1/2 w-px bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.09)_0_4px,transparent_4px_10px)]"
                />
              </div>
            ))}

            <svg
              viewBox={`0 0 ${VB.w} ${VB.h}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden
            >
              {edges.map(({ edge, step }) => (
                <path
                  key={edge.join(">")}
                  data-edge
                  data-step={step}
                  d={edgePath(nodeMap, edge)}
                  pathLength={1}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  className="stroke-white/25 transition-[stroke] duration-500 data-[on=true]:stroke-[var(--color-story-bright)]"
                  strokeWidth={1}
                />
              ))}
            </svg>

            <ul aria-label="Department structure">
              {nodes.map((node) => (
                <li
                  key={node.id}
                  data-node
                  data-id={node.id}
                  className="group bg-ink/85 absolute flex flex-col justify-center border border-white/20 px-[0.9cqw] transition-[border-color,background-color,box-shadow] duration-500 data-[on=true]:border-[var(--color-story-bright)] data-[on=true]:bg-[rgba(45,212,191,0.09)] data-[on=true]:shadow-[0_0_32px_-6px_rgba(45,212,191,0.45)]"
                  style={{
                    left: pct(node.x - node.w / 2, VB.w),
                    top: pct(node.y - NODE_H / 2, VB.h),
                    width: pct(node.w, VB.w),
                    height: pct(NODE_H, VB.h),
                  }}
                >
                  {/* Ports where connectors meet the box. */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[3px] h-[5px] w-[5px] -translate-y-1/2 bg-white/50 group-data-[on=true]:bg-[var(--color-story-bright)]"
                  />
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-[3px] h-[5px] w-[5px] -translate-y-1/2 bg-white/50 group-data-[on=true]:bg-[var(--color-story-bright)]"
                  />
                  <span className="font-display truncate text-[max(10px,1.2cqw)] leading-tight font-semibold tracking-[-0.01em] text-white/85 group-data-[on=true]:text-white">
                    {node.label}
                  </span>
                  <span className="mt-[0.2cqw] truncate font-mono text-[max(8px,0.72cqw)] tracking-[0.12em] text-white/45 uppercase group-data-[on=true]:text-[var(--color-story-bright)]">
                    {node.sub}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Without the scrubbed scene: every stage, in order. */}
        <ol className="story:hidden grid grid-cols-1 gap-px border-t border-white/15 md:grid-cols-2">
          {steps.map((step, i) => (
            <li key={i} className="border-b border-white/15 py-7 md:pr-8">
              <StageText step={step} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StageText({ step }: { step: Step }) {
  return (
    <>
      <p className="text-story-bright font-mono text-xs tracking-[0.2em] uppercase">
        {step.kicker}
      </p>
      <h3 className="font-display mt-3 text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
        {step.title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-white/70">{step.body}</p>
      {step.facts && (
        <p className="mt-4 font-mono text-xs tracking-[0.16em] text-white/80 uppercase">
          {step.facts.join(" · ")}
        </p>
      )}
      {step.tools && (
        <p className={cn("mt-2 font-mono text-xs tracking-[0.12em] text-white/50 uppercase")}>
          {step.tools.join(" · ")}
        </p>
      )}
      {step.href && (
        <Link
          href={step.href}
          className="text-story-bright mt-4 inline-flex min-h-8 items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] uppercase hover:underline"
        >
          Explore course <span aria-hidden>→</span>
        </Link>
      )}
    </>
  );
}
