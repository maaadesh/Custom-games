"use client";

import { seeded } from "@/lib/utils";
import type { Dimension } from "@/content/kingdoms";

/* Blocky silhouettes, one per dimension. Vector, deterministic, and cheap —
   the same voxel language as the hero so the site reads as one world. */

function steppedRidge(seed: number, steps: number, base: number, amp: number, step: number) {
  const rand = seeded(seed);
  const pts: number[] = [];
  let h = base;
  for (let i = 0; i <= steps; i++) {
    h += (rand() - 0.5) * amp + (base - h) * 0.22;
    pts.push(Math.round(h / 6) * 6);
  }
  let d = `M-100 700 L-100 ${pts[0]}`;
  pts.forEach((y, i) => {
    const x = -100 + i * step;
    d += ` L${x} ${y} L${x + step} ${y}`;
  });
  d += ` L${-100 + pts.length * step} 700 Z`;
  return d;
}

const OW_FAR = steppedRidge(11, 40, 300, 90, 44);
const OW_NEAR = steppedRidge(29, 26, 430, 120, 68);
const NE_FAR = steppedRidge(37, 34, 280, 150, 52);
const NE_NEAR = steppedRidge(53, 22, 470, 150, 80);

function Conifer({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-2.5 0 h5 v-11 h-5z" />
      <path d="M-11 -10 h22 v-8 h-22z M-8.5 -18 h17 v-8 h-17z M-6 -26 h12 v-8 h-12z M-3.5 -34 h7 v-7 h-7z" />
    </g>
  );
}

const owTrees = (() => {
  const rand = seeded(303);
  return Array.from({ length: 30 }, () => ({
    x: -80 + rand() * 1900,
    y: 424 + (rand() - 0.5) * 30,
    s: 0.8 + rand() * 0.8,
  }));
})();

/** Overworld: hills, forest, a walled village. */
function Overworld() {
  return (
    <g>
      <path d={OW_FAR} fill="#20323a" opacity="0.7" />
      <path d={OW_NEAR} fill="#0b1418" />
      <g fill="#0a1013" opacity="0.9">
        {owTrees.map((t, i) => (
          <Conifer key={i} {...t} />
        ))}
      </g>
      {/* village on the near ridge */}
      <g fill="#05090b" transform="translate(320 430)">
        <path d="M0 0 h54 v44 h-54z M8 -14 h38 v14 h-38z" />
        <path d="M70 12 h40 v32 h-40z M78 0 h24 v12 h-24z" />
        <path d="M-52 18 h38 v26 h-38z" />
        <path d="M124 -8 h20 v52 h-20z M120 -20 h28 v12 h-28z" />
      </g>
      {/* windows */}
      <g fill="#ffd98a" opacity="0.75" transform="translate(320 430)">
        <rect x="14" y="14" width="6" height="8" />
        <rect x="34" y="14" width="6" height="8" />
        <rect x="84" y="22" width="5" height="7" />
        <rect x="-40" y="28" width="5" height="7" />
      </g>
    </g>
  );
}

/** Nether: basalt spires, fortress arches, lava at the base. */
function Nether() {
  return (
    <g>
      <path d={NE_FAR} fill="#3a1109" opacity="0.7" />
      {/* hanging spires from the ceiling */}
      <g fill="#250906" opacity="0.85">
        <path d="M180 -100 h44 v210 l-22 60 -22-60z" />
        <path d="M620 -100 h34 v150 l-17 48 -17-48z" />
        <path d="M1180 -100 h52 v240 l-26 70 -26-70z" />
        <path d="M1520 -100 h30 v130 l-15 42 -15-42z" />
      </g>
      {/* lava horizon glows from behind the near ridge */}
      <rect x="-100" y="330" width="2000" height="380" fill="url(#lava)" />
      <path d={NE_NEAR} fill="#120401" />
      {/* fortress silhouette */}
      <g fill="#0d0301" transform="translate(880 470)">
        <path d="M0 0 h300 v34 h-300z" />
        <path d="M0 -26 h26 v26 h-26z M52 -26 h26 v26 h-26z M104 -26 h26 v26 h-26z M156 -26 h26 v26 h-26z M208 -26 h26 v26 h-26z M260 -26 h26 v26 h-26z" />
        <path d="M-34 -74 h46 v108 h-46z M288 -74 h46 v108 h-46z" />
        <path d="M116 -120 h68 v154 h-68z" />
        <path d="M108 -142 h84 v22 h-84z" />
        {/* arch */}
        <path d="M56 34 h34 v-46 h-34z M210 34 h34 v-46 h-34z M56 -12 h188 v-20 h-188z" />
      </g>
      {/* molten channels catching the light at the very base */}
      <g fill="url(#molten)">
        <rect x="-100" y="672" width="2000" height="28" />
      </g>
    </g>
  );
}

/** The End: floating islands, end-city towers, void below. */
function End() {
  return (
    <g>
      {/* far islands */}
      <g fill="#241338" opacity="0.75">
        <path d="M120 250 h200 v34 h-200z M150 284 h140 v26 h-140z M186 310 h70 v20 h-70z" />
        <path d="M1420 200 h170 v30 h-170z M1448 230 h116 v22 h-116z M1480 252 h56 v18 h-56z" />
      </g>
      {/* main island */}
      <g fill="#150a22">
        <path d="M520 380 h520 v56 h-520z" />
        <path d="M572 436 h420 v44 h-420z" />
        <path d="M660 480 h250 v40 h-250z" />
        <path d="M730 520 h110 v34 h-110z" />
      </g>
      {/* end city towers */}
      <g fill="#0d0518" transform="translate(690 380)">
        <path d="M0 0 h74 v-150 h-74z" />
        <path d="M-14 -150 h102 v-26 h-102z" />
        <path d="M14 -176 h46 v-40 h-46z" />
        <path d="M180 0 h54 v-96 h-54z" />
        <path d="M168 -96 h78 v-22 h-78z" />
        <path d="M-96 0 h44 v-64 h-44z" />
      </g>
      {/* purple window light */}
      <g fill="#c79bff" opacity="0.85" transform="translate(690 380)">
        <rect x="20" y="-120" width="8" height="12" />
        <rect x="46" y="-120" width="8" height="12" />
        <rect x="28" y="-66" width="8" height="12" />
        <rect x="196" y="-72" width="7" height="10" />
        <rect x="-84" y="-44" width="6" height="9" />
      </g>
      {/* small drifting isles */}
      <g fill="#1c0f2c" opacity="0.8">
        <path d="M300 520 h96 v22 h-96z M318 542 h58 v16 h-58z" />
        <path d="M1180 470 h120 v24 h-120z M1204 494 h70 v18 h-70z" />
      </g>
    </g>
  );
}

const SCENES: Record<Dimension, () => React.JSX.Element> = {
  overworld: Overworld,
  nether: Nether,
  end: End,
};

export default function DimensionScene({ id }: { id: Dimension }) {
  const Scene = SCENES[id];
  return (
    <svg
      viewBox="0 0 1800 700"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 bottom-0 h-[72%] w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="lava" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6a1a" stopOpacity="0" />
          <stop offset="48%" stopColor="#ff5a10" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffb257" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="molten" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd08a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff6a1a" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <Scene />
    </svg>
  );
}
