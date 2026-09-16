"use client";

import { useEffect, useRef } from "react";
import { usePerfTier, usePageVisible, useInViewport, useReducedMotion } from "@/lib/hooks";
import { seeded } from "@/lib/utils";

type Variant = "ember" | "dust" | "void" | "snow";

interface Props {
  variant?: Variant;
  /** Multiplier on the tier-derived particle budget. */
  density?: number;
  className?: string;
  /** Particles drift toward the pointer when true (desktop only). */
  interactive?: boolean;
}

interface P {
  x: number; y: number; vx: number; vy: number;
  r: number; life: number; maxLife: number; hue: number; seed: number;
}

const PALETTES: Record<Variant, { hue: [number, number]; sat: number; light: [number, number]; blend: GlobalCompositeOperation }> = {
  ember: { hue: [14, 44], sat: 92, light: [52, 68], blend: "lighter" },
  dust:  { hue: [40, 52], sat: 42, light: [70, 86], blend: "lighter" },
  void:  { hue: [258, 292], sat: 88, light: [58, 76], blend: "lighter" },
  snow:  { hue: [200, 220], sat: 18, light: [82, 95], blend: "source-over" },
};

/**
 * GPU-friendly 2D particle field.
 *
 * - particle budget scales with the device tier
 * - the rAF loop stops entirely when offscreen or when the tab is hidden
 * - renders nothing at all under prefers-reduced-motion
 */
export default function EmberField({
  variant = "ember",
  density = 1,
  className,
  interactive = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  /* Visibility toggles the loop; it must not rebuild the particle field,
     otherwise every scroll past resets the animation. */
  const loopRef = useRef<{ start: () => void; stop: () => void } | null>(null);
  const tier = usePerfTier();
  const visible = usePageVisible();
  const inView = useInViewport(wrapRef, "120px");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const budget = { high: 130, medium: 70, low: 28 }[tier];
    const count = Math.round(budget * density);
    const pal = PALETTES[variant];
    const rand = seeded(1337 + count);

    let w = 0, h = 0, dpr = 1;
    let raf = 0;
    let running = false;
    const particles: P[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const spawn = (p: P, initial = false) => {
      p.x = rand() * w;
      p.y = initial ? rand() * h : h + rand() * 40;
      p.vx = (rand() - 0.5) * 0.22;
      p.vy = -(0.14 + rand() * 0.42);
      p.r = 0.5 + rand() * (variant === "dust" ? 1.5 : 2.1);
      p.maxLife = 340 + rand() * 700;
      p.life = initial ? rand() * p.maxLife : 0;
      p.hue = pal.hue[0] + rand() * (pal.hue[1] - pal.hue[0]);
      p.seed = rand() * 1000;
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, tier === "high" ? 2 : 1.5);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < count; i++) {
      const p: P = { x: 0, y: 0, vx: 0, vy: 0, r: 1, life: 0, maxLife: 1, hue: 0, seed: 0 };
      spawn(p, true);
      particles.push(p);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const onPointer = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x > -80 && pointer.x < w + 80 && pointer.y > -80 && pointer.y < h + 80;
    };
    if (interactive && tier !== "low") {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    let t = 0;
    const draw = () => {
      if (!running) return;
      t += 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = pal.blend;

      for (const p of particles) {
        p.life += 1;
        if (p.life > p.maxLife || p.y < -30) spawn(p);

        // gentle horizontal sway, unique per particle
        const sway = Math.sin((t + p.seed) * 0.006) * 0.14;
        p.x += p.vx + sway;
        p.y += p.vy;

        // pointer attraction — subtle, never distracting
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 26000 && d2 > 1) {
            const f = (1 - d2 / 26000) * 0.05;
            p.x += dx * f;
            p.y += dy * f;
          }
        }

        const lifeT = p.life / p.maxLife;
        // fade in over the first 12%, out over the last 45%
        const alpha =
          Math.min(1, lifeT / 0.12) * Math.min(1, (1 - lifeT) / 0.45) * 0.85;
        if (alpha <= 0.01) continue;

        const light = pal.light[0] + (pal.light[1] - pal.light[0]) * (1 - lifeT);
        ctx.beginPath();
        ctx.fillStyle = `hsl(${p.hue} ${pal.sat}% ${light}% / ${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // a soft halo on the brightest embers only — cheap bloom
        if (tier === "high" && p.r > 1.6 && variant !== "snow") {
          ctx.beginPath();
          ctx.fillStyle = `hsl(${p.hue} ${pal.sat}% ${light}% / ${alpha * 0.14})`;
          ctx.arc(p.x, p.y, p.r * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    loopRef.current = {
      start: () => {
        if (running) return;
        running = true;
        raf = requestAnimationFrame(draw);
      },
      stop: () => {
        running = false;
        cancelAnimationFrame(raf);
      },
    };
    loopRef.current.start();

    return () => {
      loopRef.current?.stop();
      loopRef.current = null;
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [tier, density, variant, reduced, interactive]);

  useEffect(() => {
    if (visible && inView) loopRef.current?.start();
    else loopRef.current?.stop();
  }, [visible, inView]);

  return (
    <div
      ref={wrapRef}
      data-motion-decorative
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 overflow-hidden"}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
