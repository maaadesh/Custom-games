"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import { seeded } from "@/lib/utils";
import { useReducedMotion, usePerfTier } from "@/lib/hooks";

/* ------------------------------------------------------------------ *
 * Voxel ridgelines.
 *
 * A stepped skyline reads as Minecraft without being a screenshot, and stays
 * razor sharp at any resolution because it is vector. Generated once at module
 * scope from fixed seeds so server and client always agree.
 * ------------------------------------------------------------------ */

function ridge({
  seed,
  steps,
  base,
  amp,
  step = 40,
  roughness = 0.55,
}: {
  seed: number;
  steps: number;
  base: number;
  amp: number;
  step?: number;
  roughness?: number;
}) {
  const rand = seeded(seed);
  const pts: number[] = [];
  let h = base;
  for (let i = 0; i <= steps; i++) {
    const pull = (base - h) * 0.2; // mean reversion keeps the ridge in band
    h += (rand() - 0.5) * amp * roughness + pull;
    pts.push(Math.round(h / 8) * 8); // snap to a block grid
  }
  let d = `M-200 1200 L-200 ${pts[0]}`;
  for (let i = 0; i < pts.length; i++) {
    const x = -200 + i * step;
    d += ` L${x} ${pts[i]} L${x + step} ${pts[i]}`;
  }
  d += ` L${-200 + pts.length * step} 1200 Z`;
  return d;
}

/** Blocky conifers scattered along a ridge — the strongest Minecraft signal. */
function trees(seed: number, count: number, y: number, spread: number, scale: number) {
  const rand = seeded(seed);
  const out: { x: number; y: number; s: number }[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: -180 + rand() * spread,
      y: y + (rand() - 0.5) * 26,
      s: scale * (0.72 + rand() * 0.6),
    });
  }
  return out;
}

function Conifer({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 0 h6 v-14 h-6z" />
      <path d="M-13 -12 h26 v-9 h-26z M-10 -21 h20 v-9 h-20z M-7 -30 h14 v-9 h-14z M-4 -39 h8 v-8 h-8z" />
    </g>
  );
}

const T2 = trees(55, 34, 500, 2160, 1.0);
const T3 = trees(77, 26, 646, 2160, 1.45);

const R1 = ridge({ seed: 7, steps: 70, base: 392, amp: 130, step: 44, roughness: 1 });
const R2 = ridge({ seed: 23, steps: 58, base: 500, amp: 150, step: 52, roughness: 0.85 });
const R3 = ridge({ seed: 91, steps: 44, base: 640, amp: 170, step: 62, roughness: 0.75 });
const R4 = ridge({ seed: 401, steps: 28, base: 830, amp: 200, step: 96, roughness: 0.6 });

/** A blocky keep on the mid ridge — the kingdom the whole story is about. */
function Keep() {
  return (
    <g>
      {/* curtain wall + crenellations */}
      <path d="M-210 132 h420 v52 h-420z" />
      <path d="M-210 106 h26 v26 h-26z M-158 106 h26 v26 h-26z M-106 106 h26 v26 h-26z M-54 106 h26 v26 h-26z M-2 106 h26 v26 h-26z M50 106 h26 v26 h-26z M102 106 h26 v26 h-26z M154 106 h26 v26 h-26z" />
      {/* flanking towers */}
      <path d="M-236 30 h54 v154 h-54z M156 30 h54 v154 h-54z" />
      <path d="M-244 12 h70 v20 h-70z M148 12 h70 v20 h-70z" />
      <path d="M-232 -14 l23 -34 23 34z M160 -14 l23 -34 23 34z" />
      {/* central keep */}
      <path d="M-72 -58 h144 v242 h-144z" />
      <path d="M-84 -80 h168 v24 h-168z" />
      <path d="M-84 -104 h22 v24 h-22z M-40 -104 h22 v24 h-22z M4 -104 h22 v24 h-22z M48 -104 h22 v24 h-22z" />
      {/* spire */}
      <path d="M-24 -186 h48 v82 h-48z" />
      <path d="M-34 -206 h68 v22 h-68z" />
      <path d="M0 -272 l20 66 h-40z" />
      {/* banner mast */}
      <path d="M-3 -336 h6 v66 h-6z" />
      <path d="M3 -330 h44 v28 l-10 -10 -10 10 -10 -10 -10 10z" />
      {/* outbuildings */}
      <path d="M-330 96 h64 v88 h-64z M-320 74 h44 v22 h-44z" />
      <path d="M244 108 h58 v76 h-58z M254 88 h38 v20 h-38z" />
    </g>
  );
}

/** A ruined gateway on the near-left — the realm's broken doors. */
function RuinedGate() {
  return (
    <g>
      <path d="M0 0 h34 v230 h-34z" />
      <path d="M148 0 h34 v230 h-34z" />
      <path d="M0 -34 h182 v34 h-182z" />
      <path d="M0 -34 h34 v-40 h-34z" />
      <path d="M148 -74 h34 v40 h-34z" />
      {/* fallen blocks */}
      <path d="M64 196 h26 v34 h-26z M96 214 h20 v16 h-20z" />
    </g>
  );
}

function FloatingIsles() {
  return (
    <g>
      <path d="M96 250 h104 v20 h-104z M114 270 h66 v16 h-66z M136 286 h30 v14 h-30z" />
      <path d="M1568 176 h76 v16 h-76z M1584 192 h46 v14 h-46z M1596 206 h20 v10 h-20z" />
      <path d="M1332 296 h50 v14 h-50z M1344 310 h26 v10 h-26z" />
    </g>
  );
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const tier = usePerfTier();

  const rawScroll = useScroll({ target: ref, offset: ["start start", "end start"] });
  /* Mirrored — see useSafeScrollProgress in lib/hooks for why scroll values
     are never bound straight to a style in this project. */
  const scrollYProgress = useMotionValue(0);
  useMotionValueEvent(rawScroll.scrollYProgress, "change", (v) => scrollYProgress.set(v));

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 55, damping: 20, mass: 0.7 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  useEffect(() => {
    if (reduced || tier === "low") return;
    const on = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [px, py, reduced, tier]);

  /* Each layer gets its own pointer strength and scroll rate. The difference
     between those rates is what the eye reads as depth. Written out explicitly
     so the hook order is statically obvious. */
  const islesX = useTransform(sx, [-1, 1], [8, -8]);
  const islesY = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 4 + s * 30);
  const r1X = useTransform(sx, [-1, 1], [14, -14]);
  const r1Y = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 6 + s * 55);
  const r2X = useTransform(sx, [-1, 1], [26, -26]);
  const r2Y = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 11 + s * 100);
  const r3X = useTransform(sx, [-1, 1], [44, -44]);
  const r3Y = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 18 + s * 165);
  const r4X = useTransform(sx, [-1, 1], [76, -76]);
  const r4Y = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 30 + s * 270);
  const glowX = useTransform(sx, [-1, 1], [20, -20]);
  const glowY = useTransform([sy, scrollYProgress], ([p, s]: number[]) => p * 8 + s * 80);

  const skyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.12]);
  const still = reduced || tier === "low";
  const S = (x: unknown, y: unknown) =>
    still ? undefined : ({ x, y } as Record<string, unknown>);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.svg
        viewBox="0 0 1800 1000"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        style={still ? undefined : { opacity: skyOpacity }}
      >
        <defs>
          {/* atmospheric perspective: distant rock is lighter and bluer */}
          <linearGradient id="hs1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b4160" />
            <stop offset="70%" stopColor="#23283f" />
            <stop offset="100%" stopColor="#1b2033" />
          </linearGradient>
          <linearGradient id="hs2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c3049" />
            <stop offset="80%" stopColor="#171b2c" />
            <stop offset="100%" stopColor="#121623" />
          </linearGradient>
          <linearGradient id="hs3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#161a2a" />
            <stop offset="100%" stopColor="#0a0c15" />
          </linearGradient>
          <linearGradient id="hs4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#07080f" />
            <stop offset="100%" stopColor="#020306" />
          </linearGradient>

          <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8b878" stopOpacity="0" />
            <stop offset="65%" stopColor="#c2a06a" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#8e7a54" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="hs-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7dfa4" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#e3c076" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#e3c076" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="hs-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#f7dfa4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f7dfa4" stopOpacity="0" />
          </radialGradient>
          <filter id="hs-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="hs-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="40" />
          </filter>
        </defs>

        {/* --- far: floating isles ------------------------------------ */}
        <motion.g style={S(islesX, islesY)}>
          <g fill="#3a4060" opacity="0.45">
            <FloatingIsles />
          </g>
        </motion.g>

        {/* --- light beam onto the keep ------------------------------- */}
        <motion.g style={S(glowX, glowY)}>
          <g filter="url(#hs-blur)">
            <path d="M1250 -60 L1418 -60 L1512 720 L1152 720 Z" fill="url(#hs-beam)" />
          </g>
          <ellipse
            cx="1330"
            cy="450"
            rx="330"
            ry="190"
            fill="url(#hs-halo)"
            opacity="0.55"
            filter="url(#hs-blur-lg)"
          />
        </motion.g>

        {/* --- ridge 1 (furthest) ------------------------------------- */}
        <motion.g style={S(r1X, r1Y)}>
          <path d={R1} fill="url(#hs1)" opacity="0.5" />
          <rect x="-200" y="330" width="2200" height="330" fill="url(#haze)" opacity="0.55" />
        </motion.g>

        {/* --- ridge 2 ------------------------------------------------ */}
        <motion.g style={S(r2X, r2Y)}>
          <path d={R2} fill="url(#hs2)" opacity="0.9" />
          <g fill="#14182a" opacity="0.85">
            {T2.map((t, i) => (
              <Conifer key={i} {...t} />
            ))}
          </g>
          <rect x="-200" y="440" width="2200" height="330" fill="url(#haze)" opacity="0.42" />
        </motion.g>

        {/* --- ridge 3 + the keep ------------------------------------- */}
        <motion.g style={S(r3X, r3Y)}>
          <path d={R3} fill="url(#hs3)" />
          <g fill="#080a12">
            {T3.map((t, i) => (
              <Conifer key={i} {...t} />
            ))}
          </g>
          <g fill="#090b12" transform="translate(1330 586) scale(0.86)">
            <Keep />
          </g>
          {/* lit windows — the only warm points in the silhouette */}
          <g fill="#ffe6b0" transform="translate(1330 586) scale(0.86)">
            <rect x="-46" y="-18" width="9" height="14" opacity="0.95" />
            <rect x="-8" y="-18" width="9" height="14" opacity="0.8" />
            <rect x="30" y="-18" width="9" height="14" opacity="0.95" />
            <rect x="-46" y="42" width="9" height="14" opacity="0.7" />
            <rect x="30" y="42" width="9" height="14" opacity="0.9" />
            <rect x="-214" y="76" width="8" height="12" opacity="0.6" />
            <rect x="178" y="76" width="8" height="12" opacity="0.6" />
            <rect x="-310" y="128" width="7" height="11" opacity="0.5" />
            <rect x="264" y="138" width="7" height="11" opacity="0.5" />
          </g>
          <rect x="-200" y="600" width="2200" height="300" fill="url(#haze)" opacity="0.3" />
        </motion.g>

        {/* --- ridge 4 (nearest) + ruined gate ------------------------ */}
        <motion.g style={S(r4X, r4Y)}>
          <path d={R4} fill="url(#hs4)" />
          <g fill="#010204" transform="translate(150 700) scale(1.05)">
            <RuinedGate />
          </g>
        </motion.g>
      </motion.svg>

      {/* ground fade so the hero dissolves into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void via-void/80 to-transparent" />
    </div>
  );
}
