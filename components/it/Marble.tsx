"use client";

import { useEffect, useRef } from "react";

/**
 * A slow liquid-marble field: domain-warped noise with thin veins, a few
 * percent above the page's near-black so it reads as texture, not image.
 *
 * Plain WebGL, one full-screen triangle, no dependencies. It renders at a
 * fraction of device resolution (it is soft by nature), at ~30fps, only while
 * the section is on screen and the tab is visible. Under reduced motion it
 * draws one still frame. If WebGL is unavailable the canvas stays empty and the
 * section's own background shows.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r.y*1.5;float s=t*.035;
  vec2 q=vec2(fbm(uv+s),fbm(uv+vec2(5.2,1.3)-s));
  vec2 w=vec2(fbm(uv+3.*q+vec2(1.7,9.2)+s*1.4),fbm(uv+3.*q+vec2(8.3,2.8)-s));
  float f=fbm(uv+3.2*w);
  float vein=pow(1.-abs(sin(f*10.)),7.);
  float c=f*f*.09+vein*.06;
  vec3 col=vec3(.031,.035,.043)+vec3(c)+vec3(0.,.025,.022)*vein;
  gl_FragColor=vec4(col,1.);
}`;

const SCALE = 0.5;

export function Marble({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas) return;
    // Anything short of a working context leaves the canvas hidden, so the
    // section's own dark background shows instead of a blank grey layer.
    canvas.style.visibility = "hidden";
    if (!gl || gl.isContextLost()) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    const onLost = () => (canvas.style.visibility = "hidden");
    canvas.addEventListener("webglcontextlost", onLost);
    gl.useProgram(prog);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "r");
    const uTime = gl.getUniformLocation(prog, "t");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (time: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * SCALE;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(still ? 12 : performance.now() / 1000);
    };
    const ro = new ResizeObserver(() => {
      resize();
      canvas.style.visibility = "";
    });
    ro.observe(canvas);

    let raf = 0;
    let visible = false;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      draw(now / 1000);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", onLost);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      // Free what this effect made, but keep the context: a canvas hands back the
      // same context on the next mount (React remounts in development), and a
      // lost one could never draw again.
      gl.deleteBuffer(buffer);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
