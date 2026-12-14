"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { KernelSize } from "postprocessing";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticlePortrait, type PointerState } from "./ParticlePortrait";
import { useDeviceTier, usePrefersReducedMotion } from "@/lib/three/useDeviceTier";

/**
 * The hero's 3D layer.
 *
 * Sits behind the headline, never in front of it: the hero copy stays
 * server-rendered HTML so it remains the LCP element and readable to crawlers
 * and screen readers. This canvas is decorative and hidden from the
 * accessibility tree.
 *
 * Rendering stops whenever the hero leaves the viewport or the tab is hidden.
 */

/** Width / height of public/hero/portrait.webp. */
const PORTRAIT_ASPECT = 600 / 606;

/** The site's content column: Container is max-w-7xl. */
const CONTAINER_MAX_PX = 1280;

/**
 * The mockup's geometry, measured from the design (1171×667): the portrait
 * image stands 102.4% of the hero's height (capped at 63% of the content
 * column on screens taller than the mockup), its right edge sits 10% of the column width in from the
 * column's outer edge, and 7.8% of it bleeds off the bottom.
 */
const MOCKUP = {
  heightOfHero: 1.024,
  maxHeightOfColumn: 0.63,
  rightInsetOfColumn: 0.1,
  bottomBleed: 0.078,
};

/**
 * Sizes and places the portrait.
 *
 * Wide screens: the mockup's geometry, measured against the same centred
 * content column as the headline, nav and HUD (not the window — on a 1920px
 * screen the column is 1280px, and window-relative placement leaves the face
 * out past the HUD). On screens taller than the mockup's proportions the face
 * is capped by the column width so it never runs into the headline.
 *
 * Narrow screens: lower right, below the paragraph, never behind body copy.
 *
 * The image and the cloud are one unit tall, so `scale` is height in world units.
 */
function Framing({ children }: { children: React.ReactNode }) {
  const { viewport, size } = useThree();
  const wide = viewport.aspect > 1.05;
  const worldPerPx = viewport.width / size.width;

  let height: number;
  let x: number;
  let bleed = 0.02;

  if (wide) {
    const columnPx = Math.min(size.width, CONTAINER_MAX_PX);
    const heightPx = Math.min(
      size.height * MOCKUP.heightOfHero,
      columnPx * MOCKUP.maxHeightOfColumn,
    );
    const rightPx = columnPx / 2 - columnPx * MOCKUP.rightInsetOfColumn;
    height = heightPx * worldPerPx;
    x = (rightPx - (heightPx * PORTRAIT_ASPECT) / 2) * worldPerPx;
    bleed = MOCKUP.bottomBleed;
  } else {
    height = viewport.height * 0.46;
    x = viewport.width * 0.22;
  }

  const y = -viewport.height / 2 + height / 2 - height * bleed;

  return (
    <group position={[x, y, 0]} scale={height}>
      {children}
    </group>
  );
}

/** Camera dolly driven by scroll, with a breath of pointer parallax. */
function CameraRig({
  pointer,
  scrollRef,
  frozen,
}: {
  pointer: React.RefObject<PointerState>;
  scrollRef: React.RefObject<number>;
  frozen: boolean;
}) {
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { camera } = state;
    const scroll = scrollRef.current ?? 0;
    const p = pointer.current;

    if (frozen) {
      camera.position.set(0, 0, 9.2);
      camera.lookAt(target);
      return;
    }

    // Pull back and lift slightly as the hero scrolls away.
    const z = 9.2 + scroll * 1.6;
    const x = p?.active ? p.x * 0.16 : 0;
    const y = (p?.active ? p.y * 0.08 : 0) + scroll * 0.4;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, x, 2.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 2.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 2.6, dt);
    camera.lookAt(target);
  });

  return null;
}

/** Surfaces WebGL context loss so the page can drop the canvas cleanly. */
function ContextLossGuard({ onLost }: { onLost: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const handle = (event: Event) => {
      // Prevent the default so the browser will restore the context if it can.
      event.preventDefault();
      onLost();
    };
    canvas.addEventListener("webglcontextlost", handle);
    return () => canvas.removeEventListener("webglcontextlost", handle);
  }, [gl, onLost]);

  return null;
}

export default function HeroScene({ onContextLost }: { onContextLost?: () => void }) {
  const budget = useDeviceTier();
  const reducedMotion = usePrefersReducedMotion();

  const pointer = useRef<PointerState>({ x: 0, y: 0, active: false });
  const scrollRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  // Pointer is tracked on the window, because the canvas is pointer-events:none
  // so the copy above it stays selectable and the CTAs stay clickable.
  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.current.active = e.clientY >= rect.top && e.clientY <= rect.bottom;
    };
    const onLeave = () => {
      pointer.current.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  // Scroll progress through the hero, written into a ref by ScrollTrigger.
  // Deliberately not React state: this updates every frame, and setState here
  // would re-render the whole tree sixty times a second.
  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        scrollRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? true),
      { rootMargin: "100px" },
    );
    observer.observe(el);

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const animating = !reducedMotion && onScreen && tabVisible;

  return (
    <div ref={containerRef} aria-hidden className="absolute inset-0 z-0 opacity-80 lg:opacity-100">
      <Canvas
        frameloop={animating ? "always" : "demand"}
        dpr={budget.dpr}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          // The cloud is additive on a dark ground; depth sorting buys nothing
          // and costs fill rate at this particle count.
          depth: false,
        }}
        camera={{ position: [0, 0, 9.2], fov: 40, near: 0.1, far: 60 }}
        // The portrait's colours are exact image values. R3F's defaults (ACES
        // tone mapping plus an sRGB output conversion) would treat them as
        // linear light and convert them again — lifting the shadows, draining
        // the saturation, and turning a deep-blue face milky cyan.
        flat
        linear
        style={{ pointerEvents: "none" }}
      >
        {onContextLost && <ContextLossGuard onLost={onContextLost} />}
        <CameraRig pointer={pointer} scrollRef={scrollRef} frozen={reducedMotion} />

        <Framing>
          <ParticlePortrait
            count={budget.particles}
            pointer={pointer}
            scrollRef={scrollRef}
            frozen={reducedMotion}
          />
        </Framing>

        {budget.bloom && (
          <EffectComposer enableNormalPass={false}>
            <Bloom
              intensity={budget.bloomIntensity * 0.25}
              luminanceThreshold={0.85}
              luminanceSmoothing={0.3}
              kernelSize={KernelSize.LARGE}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
