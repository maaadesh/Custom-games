"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import {
  usePerfTier,
  usePageVisible,
  useInViewport,
  useReducedMotion,
} from "@/lib/hooks";

export type AtmoTheme = "overworld" | "nether" | "end" | "gold";

interface Props {
  theme?: AtmoTheme;
  className?: string;
  /** 0–1. Scales cloud contrast and ray strength. */
  intensity?: number;
  /** Pointer influences the camera. Off for background panels. */
  interactive?: boolean;
  /**
   * Morph through several themes instead of holding one. Driven by `progress`
   * (0–1 across the whole sequence). One context, one shader, N dimensions —
   * far cheaper than stacking a canvas per dimension.
   */
  themes?: AtmoTheme[];
  progress?: MotionValue<number>;
}

/* Colour triplets in linear-ish sRGB (0–1). horizon → mid → sky → light */
const THEMES: Record<AtmoTheme, { a: number[]; b: number[]; c: number[]; light: number[]; sun: number[] }> = {
  overworld: {
    a: [0.024, 0.042, 0.086],
    b: [0.07, 0.13, 0.21],
    c: [0.74, 0.46, 0.19],
    light: [1.0, 0.74, 0.38],
    sun: [0.76, 0.44],
  },
  nether: {
    a: [0.055, 0.016, 0.014],
    b: [0.2, 0.05, 0.025],
    c: [0.95, 0.3, 0.06],
    light: [1.0, 0.4, 0.12],
    sun: [0.42, 0.2],
  },
  end: {
    a: [0.022, 0.014, 0.055],
    b: [0.11, 0.055, 0.21],
    c: [0.46, 0.19, 0.7],
    light: [0.72, 0.4, 1.0],
    sun: [0.54, 0.6],
  },
  gold: {
    // deep blue night overhead, dusk gold at the horizon
    a: [0.012, 0.018, 0.046],
    b: [0.042, 0.058, 0.112],
    c: [0.56, 0.33, 0.13],
    light: [1.0, 0.76, 0.4],
    sun: [0.68, 0.7],
  },
};

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/* Volumetric-ish sky: FBM fog banks, horizon bloom, god rays, vignette, grain. */
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform vec3  uA;
uniform vec3  uB;
uniform vec3  uC;
uniform vec3  uLight;
uniform vec2  uSun;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // very slow camera drift driven by the pointer
  vec2 cam = uMouse * 0.045;
  p -= cam;

  float t = uTime * 0.014;

  // ---- base vertical gradient -------------------------------------
  float grad = smoothstep(0.0, 1.0, uv.y);
  vec3 col = mix(uA, uB, pow(1.0 - grad, 1.35));
  col = mix(col, uC, pow(1.0 - grad, 4.5) * 0.9);

  // ---- layered fog banks ------------------------------------------
  vec2 fp = vec2(p.x * 1.6 + t * 1.4, p.y * 2.6 - t * 0.35);
  float f1 = fbm(fp);
  float f2 = fbm(fp * 2.1 + vec2(t * 0.9, -t * 0.5) + f1 * 0.6);
  float fog = mix(f1, f2, 0.55);

  // fog concentrates near the horizon
  float horizon = smoothstep(0.62, 0.0, uv.y);
  col += uC * fog * horizon * 0.55 * uIntensity;
  col = mix(col, col * (0.72 + fog * 0.62), horizon * 0.55);

  // ---- light source & bloom ---------------------------------------
  vec2 sunP = vec2((uSun.x - 0.5) * aspect, uSun.y - 0.5) - cam * 0.4;
  float d = length(p - sunP);
  float core = exp(-d * 11.0) * 1.25;
  float bloom = exp(-d * 2.9) * 0.42;
  col += uLight * (core + bloom) * uIntensity;

  // ---- god rays: radial samples of the fog toward the light --------
  vec2 dir = (p - sunP) * 0.32;
  float rays = 0.0;
  vec2 sp = p;
  for (int i = 0; i < 10; i++) {
    sp -= dir * 0.1;
    rays += fbm(vec2(sp.x * 2.4 + t * 1.1, sp.y * 3.2)) * (1.0 - float(i) / 10.0);
  }
  rays /= 10.0;
  float rayMask = exp(-d * 1.3);
  col += uLight * rays * rayMask * 0.34 * uIntensity;

  // ---- stars / motes in the upper field -----------------------------
  float up = smoothstep(0.35, 1.0, uv.y);
  vec2 sg = floor(uv * uRes / 3.0);
  float star = step(0.9985, hash(sg));
  float tw = 0.6 + 0.4 * sin(uTime * 2.0 + hash(sg) * 60.0);
  col += vec3(star * tw * up * 0.55);

  // ---- grade ------------------------------------------------------
  // gentle filmic curve so highlights roll off instead of clipping
  col = col / (col + vec3(0.72)) * 1.32;

  // vignette
  float vig = smoothstep(1.25, 0.28, length(vec2(p.x / max(aspect, 0.001), p.y)) * 1.6);
  col *= 0.42 + vig * 0.58;

  // film grain — breaks up banding on large gradients
  float g = hash(uv * uRes + fract(uTime) * 91.7);
  col += (g - 0.5) * 0.022;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/**
 * Full-bleed atmospheric backdrop rendered in a single fragment shader.
 *
 * Falls back to a pure-CSS gradient when WebGL is unavailable, the device is
 * low-tier, or the visitor prefers reduced motion — the fallback is always
 * painted underneath, so there is never a flash of empty black.
 */
const mix = (a: number[], b: number[], t: number) =>
  a.map((v, i) => v + (b[i] - v) * t);

export default function Atmosphere({
  theme = "gold",
  className,
  intensity = 1,
  interactive = true,
  themes,
  progress,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liveRef = useRef(false);
  /* Whether the shader is actually painting is a property of the canvas, not
     of React state — writing it straight to the element avoids a render pass
     (and a setState inside an effect) for something purely visual. */
  /* The GL context lives for the lifetime of the component. Visibility only
     starts and stops the loop — tearing the context down and rebuilding it on
     every scroll would (and did) permanently lose the canvas. */
  const loopRef = useRef<{ start: () => void; stop: () => void } | null>(null);
  const tier = usePerfTier();
  const visible = usePageVisible();
  const inView = useInViewport(wrapRef, "160px");
  const reduced = useReducedMotion();

  const t = THEMES[theme];

  useEffect(() => {
    const show = (on: boolean) => {
      liveRef.current = on;
      if (canvasRef.current) canvasRef.current.style.opacity = on ? "1" : "0";
    };

    if (reduced || tier === "low") {
      show(false);
      return;
    }
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const gl =
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null) ?? null;

    if (!gl) {
      show(false);
      return;
    }

    // Software rasterisers (SwiftShader, llvmpipe, Mesa) can run this shader,
    // but only if we drop the resolution and the frame rate hard.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(
      dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    );
    const software = /swiftshader|llvmpipe|software|basic render/i.test(renderer);

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      show(false);
      return;
    }
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      show(false);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {
      res: gl.getUniformLocation(prog, "uRes"),
      time: gl.getUniformLocation(prog, "uTime"),
      mouse: gl.getUniformLocation(prog, "uMouse"),
      a: gl.getUniformLocation(prog, "uA"),
      b: gl.getUniformLocation(prog, "uB"),
      c: gl.getUniformLocation(prog, "uC"),
      light: gl.getUniformLocation(prog, "uLight"),
      sun: gl.getUniformLocation(prog, "uSun"),
      intensity: gl.getUniformLocation(prog, "uIntensity"),
    };

    gl.uniform3fv(u.a, t.a);
    gl.uniform3fv(u.b, t.b);
    gl.uniform3fv(u.c, t.c);
    gl.uniform3fv(u.light, t.light);
    gl.uniform2fv(u.sun, t.sun);
    gl.uniform1f(u.intensity, intensity);

    // Render below native resolution — the content is all low-frequency,
    // so the saving is free visually and large in GPU time.
    const scale = software ? 0.3 : tier === "high" ? 0.75 : 0.5;
    let w = 1, h = 1;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(r.width * dpr * scale));
      h = Math.max(1, Math.floor(r.height * dpr * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.res, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (interactive) window.addEventListener("pointermove", onMove, { passive: true });

    const onLost = (e: Event) => {
      e.preventDefault();
      show(false);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    const seq = themes?.length ? themes.map((n) => THEMES[n]) : null;

    let raf = 0;
    let running = false;
    const start = performance.now();
    // Cap the medium tier to ~36fps; the motion is slow enough that nobody
    // can tell, and it halves the GPU cost on laptops.
    const minFrame = software ? 1000 / 20 : tier === "high" ? 0 : 1000 / 36;
    let last = 0;

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (now - last < minFrame) return;
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;

      if (seq && progress) {
        const p = Math.min(0.9999, Math.max(0, progress.get())) * (seq.length - 1);
        const i0 = Math.floor(p);
        const f = p - i0;
        const A = seq[i0];
        const B = seq[Math.min(seq.length - 1, i0 + 1)];
        gl.uniform3fv(u.a, mix(A.a, B.a, f));
        gl.uniform3fv(u.b, mix(A.b, B.b, f));
        gl.uniform3fv(u.c, mix(A.c, B.c, f));
        gl.uniform3fv(u.light, mix(A.light, B.light, f));
        gl.uniform2fv(u.sun, mix(A.sun, B.sun, f));
      }

      gl.uniform1f(u.time, (now - start) / 1000);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    loopRef.current = {
      start: () => {
        if (running) return;
        running = true;
        raf = requestAnimationFrame(frame);
      },
      stop: () => {
        running = false;
        cancelAnimationFrame(raf);
      },
    };

    show(true);
    // Paint one frame immediately so there is never a flash of the fallback.
    gl.uniform1f(u.time, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    loopRef.current.start();

    return () => {
      show(false);
      loopRef.current?.stop();
      loopRef.current = null;
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [theme, tier, reduced, intensity, interactive, t, themes, progress]);

  // Start/stop only — never re-create the context.
  useEffect(() => {
    if (visible && inView) loopRef.current?.start();
    else loopRef.current?.stop();
  }, [visible, inView]);

  const rgb = (c: number[], m = 1) =>
    `rgb(${c.map((v) => Math.round(Math.min(1, v * m) * 255)).join(" ")})`;

  return (
    <div
      ref={wrapRef}
      data-motion-decorative
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 overflow-hidden"}
    >
      {/* CSS fallback — always painted, covered by the canvas when live */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 80% at ${t.sun[0] * 100}% ${(1 - t.sun[1]) * 100}%, ${rgb(t.light, 0.55)} 0%, transparent 55%), linear-gradient(to top, ${rgb(t.c, 0.8)} 0%, ${rgb(t.b)} 38%, ${rgb(t.a)} 100%)`,
        }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full transition-opacity duration-1000"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
