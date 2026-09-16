"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import { worldPanels } from "@/content/dimensions";
import { kingdomById } from "@/content/kingdoms";
import Atmosphere, { type AtmoTheme } from "@/components/fx/Atmosphere";
import EmberField from "@/components/fx/EmberField";
import DimensionScene from "@/components/sections/DimensionScene";
import { Eyebrow } from "@/components/ui/Section";
import { dimensionIcon } from "@/components/ui/Icons";
import { useReducedMotion, usePerfTier } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const N = worldPanels.length;

const EMBER: Record<string, "ember" | "dust" | "void"> = {
  overworld: "dust",
  nether: "ember",
  end: "void",
};

export default function Worlds() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const tier = usePerfTier();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /* Mirror the scroll progress into a plain motion value before deriving
     anything from it. Bound directly, the browser's native scroll-timeline
     path takes over and maps the range against the sticky child rather than
     the section, which desynchronises the panels. Reading it in JS keeps one
     source of truth. */
  const progress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => progress.set(v));

  /* Explicit scroll ranges. Every offset stays inside [0,1] — the browser's
     native scroll-timeline path rejects anything outside that window — and the
     first panel is fully on at progress 0 so the section never opens blank. */
  const B1 = 0.34;
  const B2 = 0.68;
  const BAND = 0.055;

  /* Panels hand over rather than dissolve through each other: the outgoing
     one is gone before the incoming one arrives, so copy never double-prints. */
  const o0 = useTransform(progress, [0, B1 - BAND, B1], [1, 1, 0]);
  const o1 = useTransform(progress, [B1, B1 + BAND, B2 - BAND, B2], [0, 1, 1, 0]);
  const o2 = useTransform(progress, [B2, B2 + BAND, 1], [0, 1, 1]);
  const opacities = [o0, o1, o2];

  const y0 = useTransform(progress, [0, B1], [0, -45]);
  const y1 = useTransform(progress, [B1 - BAND, (B1 + B2) / 2, B2 + BAND], [45, 0, -45]);
  const y2 = useTransform(progress, [B2 - BAND, 1], [45, 0]);
  const contentY = [y0, y1, y2];

  const rail0 = useTransform(o0, [0, 1], [0.28, 1]);
  const rail1 = useTransform(o1, [0, 1], [0.28, 1]);
  const rail2 = useTransform(o2, [0, 1], [0.28, 1]);
  const rails = [rail0, rail1, rail2];

  /* Transition overlays sit in the gaps between panels. */
  const fractureOpacity = useTransform(
    progress,
    [B1 - BAND * 1.3, B1, B1 + BAND * 1.3],
    [0, 1, 0],
  );
  const fractureScale = useTransform(
    progress,
    [B1 - BAND * 1.3, B1 + BAND * 1.3],
    [0.7, 1.6],
  );
  const collapseOpacity = useTransform(
    progress,
    [B2 - BAND * 1.3, B2, B2 + BAND * 1.3],
    [0, 1, 0],
  );
  const collapseScale = useTransform(
    progress,
    [B2 - BAND * 1.3, B2 + BAND * 1.3],
    [2.4, 0.12],
  );

  const still = reduced;

  return (
    <section
      id="world"
      ref={ref}
      aria-labelledby="world-title"
      className="relative"
      style={{ height: still ? "auto" : `${N * 105}vh` }}
    >
      <div
        className={cn(
          "top-0 flex h-[100svh] flex-col overflow-hidden",
          still ? "relative h-auto" : "sticky",
        )}
      >
        {/* ---- one shader, morphed across all three dimensions ---- */}
        {!still && (
          <div className="absolute inset-0" aria-hidden>
            <Atmosphere
              themes={worldPanels.map((p) => p.id as AtmoTheme)}
              progress={progress}
              intensity={1.05}
              interactive={false}
            />
            {/* terrain + particles crossfade per dimension — both are cheap */}
            {worldPanels.map((p, i) => (
              <motion.div
                key={p.id}
                className="absolute inset-0"
                style={{ opacity: opacities[i] }}
              >
                <DimensionScene id={p.id} />
                {tier !== "low" && (
                  <EmberField
                    variant={EMBER[p.id]}
                    density={p.id === "nether" ? 1.05 : 0.6}
                    interactive={false}
                  />
                )}
              </motion.div>
            ))}
            {/* scrim keeps the copy legible over any dimension */}
            {/* Desktop reads left-to-right, so the scrim runs that way too.
                On narrow screens the copy stacks, so it becomes vertical. */}
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/72 to-void/25 lg:hidden" />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(100deg, rgba(4,5,10,0.78) 0%, rgba(4,5,10,0.42) 40%, rgba(4,5,10,0.06) 68%, rgba(4,5,10,0.28) 100%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void/80 to-transparent" />
          </div>
        )}

        {/* ---- dimensional fracture: Overworld → Nether ---- */}
        {!still && (
          <motion.div
            aria-hidden
            data-motion-decorative
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            style={{ opacity: fractureOpacity }}
          >
            <motion.svg
              viewBox="0 0 400 400"
              className="h-[160%] w-[160%]"
              style={{ scale: fractureScale }}
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="frac" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ff9a4d" />
                  <stop offset="50%" stopColor="#fff2d0" />
                  <stop offset="100%" stopColor="#ff4d1a" />
                </linearGradient>
                <filter id="fracGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
              </defs>
              <g stroke="url(#frac)" strokeWidth="2.4" fill="none" strokeLinecap="round">
                <g filter="url(#fracGlow)" opacity="0.85">
                  <path d="M200 -20 L188 90 L214 130 L196 210 L220 260 L204 420" strokeWidth="6" />
                  <path d="M188 90 L120 60 M188 90 L262 44" strokeWidth="4" />
                  <path d="M196 210 L110 190 M196 210 L300 176" strokeWidth="4" />
                  <path d="M220 260 L150 300 M220 260 L318 296" strokeWidth="4" />
                </g>
                <path d="M200 -20 L188 90 L214 130 L196 210 L220 260 L204 420" />
                <path d="M188 90 L120 60 M188 90 L262 44" />
                <path d="M196 210 L110 190 M196 210 L300 176" />
                <path d="M220 260 L150 300 M220 260 L318 296" />
              </g>
            </motion.svg>
          </motion.div>
        )}

        {/* ---- portal collapse: Nether → End ---- */}
        {!still && (
          <motion.div
            aria-hidden
            data-motion-decorative
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            style={{ opacity: collapseOpacity }}
          >
            <motion.div
              className="aspect-square w-[120vmax] rounded-full"
              style={{
                scale: collapseScale,
                background:
                  "radial-gradient(circle, transparent 44%, rgba(169,112,245,0.55) 50%, rgba(70,213,230,0.35) 55%, transparent 68%)",
              }}
            />
          </motion.div>
        )}

        {/* ---- content ---- */}
        <div className="relative z-30 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
          <div className="sr-only">
            <h2 id="world-title">The world of MIKERO SMP: three dimensions</h2>
          </div>

          {worldPanels.map((p, i) => {
            const k = kingdomById[p.id];
            const Icon = dimensionIcon[p.id];
            const inner = (
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
                <div>
                  <Eyebrow>
                    {p.index} — {p.kicker}
                  </Eyebrow>
                  <h3 className="display mt-6 text-[clamp(2.3rem,6.2vw,5.4rem)] leading-[0.86] text-parchment">
                    {p.name}
                  </h3>
                  <p className="mt-7 max-w-xl text-[1.0625rem] leading-[1.7] text-parchment/80">
                    {p.headline}
                  </p>
                  <p className="mt-4 max-w-xl text-[0.9375rem] leading-[1.75] text-fog">
                    {p.body}
                  </p>
                </div>

                <div className="lg:pb-3">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <Icon
                      className="h-4 w-4"
                      style={{ color: `hsl(${k.palette.accent})` }}
                    />
                    <span
                      className="label"
                      style={{ color: `hsl(${k.palette.accent} / 0.85)` }}
                    >
                      {k.house} · {k.name}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-5">
                    {p.activities.map((a) => (
                      <li key={a.title} className="flex gap-4">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45"
                          style={{ background: `hsl(${k.palette.accent})` }}
                        />
                        <div>
                          <p className="font-mono text-[0.75rem] uppercase tracking-[0.16em] text-parchment">
                            {a.title}
                          </p>
                          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-fog">
                            {a.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );

            if (still) {
              return (
                <div
                  key={p.id}
                  className="relative border-b border-white/[0.06] py-20 first:pt-0 last:border-0"
                >
                  {inner}
                </div>
              );
            }

            return (
              <motion.div
                key={p.id}
                className="absolute inset-x-5 sm:inset-x-8 lg:inset-x-12"
                style={{ opacity: opacities[i], y: contentY[i] }}
              >
                {inner}
              </motion.div>
            );
          })}
        </div>

        {/* ---- dimension rail ---- */}
        {!still && (
          <div className="absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 sm:bottom-8 sm:gap-6">
            {worldPanels.map((p, i) => (
              <motion.div
                key={p.id}
                className="flex items-center gap-2.5"
                style={{ opacity: rails[i] }}
              >
                <span
                  className="h-1.5 w-1.5 rotate-45"
                  style={{ background: `hsl(${kingdomById[p.id].palette.accent})` }}
                />
                <span className="label whitespace-nowrap text-[0.5rem] text-parchment/70 sm:text-[0.5625rem]">
                  {p.name}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
