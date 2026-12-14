"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { samplePortrait, type PortraitCloud } from "@/lib/three/portraitCloud";
import {
  imageFragmentShader,
  imageVertexShader,
  portraitFragmentShader,
  portraitVertexShader,
} from "./shaders/portrait";

export type PointerState = { x: number; y: number; active: boolean };

const SOURCE = "/hero/portrait.webp";

/**
 * Additive blending that adds colour but never opacity.
 *
 * The canvas is transparent over the hero's HTML background. Standard
 * AdditiveBlending also accumulates alpha, so the image's black ground turns
 * the canvas opaque black — a dark box around the face. Adding to RGB only,
 * with the shaders premultiplying, keeps the canvas alpha at zero: the page
 * composites it as pure light added over the navy, and black is invisible.
 */
const ADD_COLOUR_ONLY = {
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
} as const;

/**
 * The hero portrait: a crisp image layer with a particle layer over it.
 *
 * - The image plane carries the face's full detail at rest. A particle cloud
 *   alone cannot: the source's lips are ~60px wide, and every resampling of
 *   them into dots either blurs or aliases.
 * - The particles, sampled from the same image and aligned to it, add sparkle
 *   and depth at rest and become the face when the cursor scatters it: the
 *   image dissolves around the cursor while the particles there burst out.
 *
 * Two draw calls in total. All motion is in the shaders; the CPU writes a few
 * uniforms per frame and eases the head toward the cursor.
 *
 * The image and the samples load once, asynchronously, after the canvas
 * mounts. Until both resolve nothing renders; then the portrait fades in.
 */
export function ParticlePortrait({
  count,
  pointer,
  scrollRef,
  frozen = false,
}: {
  count: number;
  pointer: React.RefObject<PointerState>;
  scrollRef: React.RefObject<number>;
  frozen?: boolean;
}) {
  const [cloud, setCloud] = useState<PortraitCloud | null>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const imageMaterialRef = useRef<THREE.ShaderMaterial>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([samplePortrait(SOURCE, count), new THREE.TextureLoader().loadAsync(SOURCE)])
      .then(([result, map]) => {
        // Raw source bytes, like the particle colours, so both layers match.
        map.colorSpace = THREE.NoColorSpace;
        map.anisotropy = 4;
        if (cancelled) {
          map.dispose();
          return;
        }
        setCloud(result);
        setTexture(map);
      })
      .catch((err: unknown) => {
        // A missing or undecodable image leaves the hero on its bare
        // background, which is designed to read on its own.
        console.warn("[hero] portrait could not be sampled", err);
      });
    return () => {
      cancelled = true;
    };
  }, [count]);

  const geometry = useMemo(() => {
    if (!cloud) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(cloud.positions, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(cloud.colors, 3));
    g.setAttribute("aDirection", new THREE.BufferAttribute(cloud.directions, 3));
    g.setAttribute("aRandom", new THREE.BufferAttribute(cloud.randoms, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(cloud.sizes, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return g;
  }, [cloud]);

  useEffect(() => () => geometry?.dispose(), [geometry]);
  useEffect(() => () => texture?.dispose(), [texture]);

  const imageUniforms = useMemo(
    () => ({
      uMap: { value: null as THREE.Texture | null },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uPointerRadius: { value: 0.19 },
      uHole: { value: 0 },
      uOpacity: { value: 0 },
      uScroll: { value: 0 },
      uGain: { value: 1 },
    }),
    [],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      // Dots a little under two source pixels across: distinct specks with
      // dark gaps between them, as in the reference.
      uSize: { value: 1.6 },
      // Idle motion is kept below a source pixel, so the face stays sharp at
      // rest; the cursor is what makes it move.
      uBreath: { value: 0.0025 },
      uDrift: { value: 0.004 },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uPointerStrength: { value: 0 },
      uPointerRadius: { value: 0.19 },
      uScroll: { value: 0 },
      uDissolve: { value: 0.5 },
      uPixelSize: { value: 1 },
      uOpacity: { value: 0 },
      uGain: { value: 1 },
      // Almost silent over the image at rest: any extra light on top of a face
      // that is already at full blue pushes it toward cyan and fills shadows.
      uRestOpacity: { value: 0.08 },
    }),
    [],
  );

  const strength = useRef(0);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);
  const worldScale = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const material = materialRef.current;
    const imageMaterial = imageMaterialRef.current;
    const group = groupRef.current;
    if (!material || !imageMaterial || !group) return;
    const im = imageMaterial.uniforms;

    const dt = Math.min(delta, 0.05);
    const t = frozen ? 6 : state.clock.elapsedTime;
    const u = material.uniforms;

    u.uTime!.value = t;
    u.uPixelRatio!.value = state.gl.getPixelRatio();
    // Screen pixels per source pixel: the portrait's rendered height divided
    // by the source image's height. Locks each particle to one image pixel.
    if (pointsRef.current && cloud) {
      pointsRef.current.getWorldScale(worldScale);
      const renderedHeight = (worldScale.y / state.viewport.height) * state.size.height;
      u.uPixelSize!.value = renderedHeight / cloud.sourceHeight;
    }
    u.uOpacity!.value = THREE.MathUtils.damp(u.uOpacity!.value, 1, 5, dt);
    u.uScroll!.value = THREE.MathUtils.damp(u.uScroll!.value, scrollRef.current ?? 0, 6, dt);
    im.uMap!.value = texture;
    im.uOpacity!.value = u.uOpacity!.value;
    im.uScroll!.value = u.uScroll!.value;

    if (frozen) return;

    const p = pointer.current;

    // The head turns slightly toward the cursor. Kept small: the image layer
    // is flat, and past a few degrees the turn reveals that.
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, p?.active ? p.x * 0.07 : 0, 2.2, dt);
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      (p?.active ? -p.y * 0.04 : 0) + Math.sin(t * 0.2) * 0.008,
      2.2,
      dt,
    );
    group.position.y = Math.sin(t * 0.32) * 0.004;

    // Project the cursor into the portrait's local space for the shader.
    if (p?.active && pointsRef.current) {
      ndc.set(p.x, p.y);
      ray.setFromCamera(ndc, state.camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        pointsRef.current.worldToLocal(hit);
        u.uPointer!.value.copy(hit);
        im.uPointer!.value.copy(hit);
      }
      // Fast in, slow out: the burst tracks the cursor, then the particles
      // drift home instead of snapping back.
      strength.current = THREE.MathUtils.damp(strength.current, 0.1, 8, dt);
    } else {
      strength.current = THREE.MathUtils.damp(strength.current, 0, 2, dt);
    }
    u.uPointerStrength!.value = strength.current;
    // The image opens up exactly as far as the particles are pushed out.
    im.uHole!.value = Math.min(1, strength.current / 0.1);
  });

  if (!geometry || !cloud || !texture) return null;

  return (
    <group ref={groupRef}>
      <mesh renderOrder={0} frustumCulled={false}>
        <planeGeometry args={[cloud.aspect, 1]} />
        <shaderMaterial
          ref={imageMaterialRef}
          uniforms={imageUniforms}
          vertexShader={imageVertexShader}
          fragmentShader={imageFragmentShader}
          transparent
          depthWrite={false}
          toneMapped={false}
          {...ADD_COLOUR_ONLY}
        />
      </mesh>
      <points renderOrder={1} ref={pointsRef} geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={portraitVertexShader}
          fragmentShader={portraitFragmentShader}
          transparent
          depthWrite={false}
          toneMapped={false}
          {...ADD_COLOUR_ONLY}
        />
      </points>
    </group>
  );
}
