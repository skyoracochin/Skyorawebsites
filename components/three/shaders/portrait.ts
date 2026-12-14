import { SIMPLEX_3D } from "./simplex";

/**
 * Shaders for the image-driven particle portrait.
 *
 * Colour comes per-particle from the source image (`aColor`), so the shader
 * does no ramping of its own — it only moves the particles: drift, breathing,
 * cursor dispersion and scroll dissolve. Everything per-frame lives here; the
 * CPU writes a handful of uniforms and nothing else.
 */

export const portraitVertexShader = /* glsl */ `
  ${SIMPLEX_3D}

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uBreath;
  uniform float uDrift;
  uniform vec3  uPointer;         // pointer target in local space
  uniform float uPointerStrength;
  uniform float uPointerRadius;
  uniform float uScroll;          // 0…1 progress through the hero
  uniform float uDissolve;
  uniform float uPixelSize;      // screen pixels per source-image pixel
  uniform float uRestOpacity;    // particle strength away from the cursor

  attribute vec3  aColor;
  attribute vec3  aDirection;
  attribute float aRandom;
  attribute float aSize;

  varying vec3  vColor;
  varying float vFade;
  varying float vTwinkle;

  void main() {
    vec3 pos = position;

    // Organic drift. The noise is sampled from position alone, never from a
    // per-particle random, so neighbouring particles move together and the
    // portrait sways as a surface. Per-particle offsets at this amplitude
    // scramble a one-pixel dot pattern and turn the face into noise.
    float t = uTime * 0.12;
    vec3 n = pos * 2.4;
    vec3 drift = vec3(
      snoise(n + vec3(0.0, t, 0.0)),
      snoise(n + vec3(t, 0.0, 11.3)),
      snoise(n + vec3(5.7, 0.0, t))
    );
    pos += drift * uDrift;

    // Breathing: a slow swell, offset per particle so it ripples.
    pos *= 1.0 + uBreath * sin(uTime * 0.55 + aRandom * 6.2831);

    // Cursor dispersion. A radial push away from the pointer plus a random
    // per-particle kick, so the face scatters into dust rather than bulging.
    vec3 toPointer = pos - uPointer;
    float dist = length(toPointer.xy);
    float influence = 1.0 - smoothstep(0.0, uPointerRadius, dist);
    influence = influence * influence * (3.0 - 2.0 * influence);
    vec3 radial = normalize(vec3(toPointer.xy, 0.25) + 1e-5);
    pos += (radial + aDirection * 0.9) * influence * uPointerStrength * (0.6 + aRandom * 0.8);

    // Scroll dissolve: the portrait comes apart into the dark as it leaves.
    pos += aDirection * uDissolve * uScroll * (0.3 + aRandom);
    pos.y += uScroll * uScroll * 0.35 * aRandom;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    // One source pixel on screen, so the face renders at the image's own
    // resolution: no larger (smears detail), no smaller (loses tone).
    gl_PointSize = max(1.0, uSize * aSize * uPixelSize * uPixelRatio);

    // Faint over the crisp image at rest; full strength — brighter, like
    // sparks — where the cursor has opened the image and they are flying.
    // As the hero scrolls away the image fades and the particles take over.
    float rest = mix(uRestOpacity, 1.0, uScroll);
    vFade = mix(rest, 1.4, influence) * (1.0 - uScroll * 0.85);
    vTwinkle = 0.9 + 0.1 * sin(uTime * 1.8 + aRandom * 23.0);
    vColor = aColor;
  }
`;

export const portraitFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uOpacity;
  uniform float uGain;

  varying vec3  vColor;
  varying float vFade;
  varying float vTwinkle;

  void main() {
    // Points are about one pixel, so the sprite is effectively a single
    // fragment: keep it solid so the colour lands exactly. Larger sparkles get
    // a round edge.
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float sprite = 1.0 - smoothstep(0.7, 1.0, d);

    // Source colours were captured against a navy ground; lift them back to
    // the saturation the mockup shows once they are additive on black.
    vec3 colour = vColor * uGain;

    float intensity = sprite * vFade * vTwinkle * uOpacity;
    // Premultiplied: the material blends (ONE, ONE) into colour only.
    gl_FragColor = vec4(colour * intensity, intensity);
  }
`;

/**
 * The crisp layer: the portrait image itself on a plane, drawn additively so
 * its black ground is transparent over the hero's navy.
 *
 * At rest this is what gives the face its full detail — a particle cloud cannot
 * carry 600 pixels of facial structure. Around the cursor the image dissolves,
 * so the scattering particles read as the face itself coming apart; when the
 * cursor leaves, the hole closes and the face is whole again.
 */
export const imageVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vUv = uv;
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const imageFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform vec3  uPointer;
  uniform float uPointerRadius;
  uniform float uHole;      // 0…1, how open the cursor hole is
  uniform float uOpacity;
  uniform float uScroll;
  uniform float uGain;

  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vec3 colour = texture2D(uMap, vUv).rgb * uGain;

    float d = length(vLocal.xy - uPointer.xy);
    float hole = (1.0 - smoothstep(uPointerRadius * 0.3, uPointerRadius * 1.05, d)) * uHole;

    float alpha = uOpacity * (1.0 - hole) * (1.0 - uScroll * 0.95);
    // Premultiplied: the material blends (ONE, ONE) into colour only.
    gl_FragColor = vec4(colour * alpha, alpha);
  }
`;
