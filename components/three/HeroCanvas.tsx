"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { preload } from "react-dom";

/**
 * Client-side mount point for the hero's 3D layer.
 *
 * Loaded with `ssr: false` so three.js never enters the server bundle and never
 * blocks first paint — the headline renders from HTML immediately and the
 * portrait fades in behind it once WebGL is ready.
 *
 * Kept fast: the portrait image is preloaded from the server-rendered HTML,
 * and the scene's code chunk starts downloading as soon as this component
 * hydrates — both in parallel, instead of one after the other behind an idle
 * wait. The scene mounts on the next frame.
 *
 * Without WebGL, or after a context loss the browser cannot recover from, the
 * scene is simply absent. The hero is designed to read on the bare background,
 * so there is no broken state and no apology banner to show.
 */
const loadScene = () => import("./HeroScene");
const HeroScene = dynamic(loadScene, { ssr: false, loading: () => null });

/** The portrait's source image — keep in step with SOURCE in ParticlePortrait. */
const PORTRAIT = "/hero/portrait.webp";

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGL2RenderingContext && (canvas.getContext("webgl2") ?? canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function HeroCanvas() {
  // Emits <link rel="preload"> in the server HTML, so the image download
  // starts with the page rather than after the 3D code arrives.
  preload(PORTRAIT, { as: "image", fetchPriority: "high" });

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;

    // Start fetching the scene's code now, and mount on the next frame — the
    // headline has already painted from HTML, so this cannot delay it.
    void loadScene();
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const onContextLost = useCallback(() => {
    // Unmount rather than leaving a dead canvas: R3F disposes the renderer and
    // the GPU resources on the way out, which also frees whatever pressure
    // caused the loss in the first place.
    setFailed(true);
  }, []);

  if (!ready || failed) return null;

  return (
    <div className="animate-[fade-in_0.6s_var(--ease-out-expo)_both] motion-reduce:animate-none">
      <HeroScene onContextLost={onContextLost} />
    </div>
  );
}
