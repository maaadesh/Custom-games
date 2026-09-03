"use client";

import { motion } from "motion/react";
import { kingdoms, type Kingdom } from "@/content/kingdoms";
import TiltCard from "@/components/fx/TiltCard";
import { dimensionIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { VIEWPORT, EASE_OUT_EXPO } from "@/lib/motion";

/** A dynasty card: sigil, seat status, doctrine, strengths, vassals. */
export function KingdomCard({ k, index }: { k: Kingdom; index: number }) {
  const Icon = dimensionIcon[k.id];
  const accent = `hsl(${k.palette.accent})`;

  return (
    <TiltCard className="group h-full" strength={5}>
      <article
        className="clip-corner relative flex h-full flex-col overflow-hidden border border-stone/80 bg-obsidian transition-colors duration-500"
        style={
          {
            "--accent": accent,
            "--accent-glow": k.palette.glow,
          } as React.CSSProperties
        }
      >
        {/* dimension sky */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: `linear-gradient(170deg, hsl(${k.palette.sky[2]} / 0.30) 0%, hsl(${k.palette.sky[1]} / 0.16) 34%, transparent 68%)`,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
          style={{ background: accent }}
        />
        {/* animated top border */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />

        <div className="relative flex flex-1 flex-col p-7 sm:p-8">
          <header className="flex items-start justify-between gap-5">
            <div>
              <span className="label text-[0.5625rem]" style={{ color: accent }}>
                {String(index + 1).padStart(2, "0")} · {k.house}
              </span>
              <h3 className="display mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] leading-none text-parchment">
                {k.name}
              </h3>
            </div>
            <span
              className="clip-corner-sm shrink-0 border p-3 transition-colors duration-500"
              style={{ borderColor: `hsl(${k.palette.accent} / 0.35)`, color: accent }}
            >
              <Icon className="h-5 w-5" />
            </span>
          </header>

          {/* seat status — the honest hook */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-white/[0.07] py-3.5">
            <span className="label text-[0.5625rem] text-fog/70">{k.seat}</span>
            <span
              className={cn(
                "font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em]",
                k.holder ? "text-parchment" : "",
              )}
              style={k.holder ? undefined : { color: accent }}
            >
              {k.holder ?? "Unclaimed"}
            </span>
          </div>

          <p className="mt-6 text-[0.9375rem] leading-[1.75] text-fog">{k.description}</p>

          <p
            className="mt-6 border-l-2 pl-4 font-display text-[1.0625rem] italic leading-snug text-parchment/90"
            style={{ borderColor: `hsl(${k.palette.accent} / 0.55)` }}
          >
            “{k.doctrine}”
          </p>

          {/* strengths */}
          <dl className="mt-8 space-y-3">
            {k.strengths.map((s, i) => (
              <div key={s.label} className="grid grid-cols-[7.5rem_1fr_2.25rem] items-center gap-3">
                <dt className="label text-[0.5625rem] text-fog/70">{s.label}</dt>
                <dd className="h-[3px] overflow-hidden bg-white/[0.07]">
                  <motion.span
                    className="block h-full origin-left"
                    style={{ background: accent }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: s.value / 100 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 1.1, delay: 0.12 + i * 0.08, ease: EASE_OUT_EXPO }}
                  />
                </dd>
                <dd className="text-right font-mono text-[0.625rem] tabular-nums text-fog/60">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-2">
            {k.traits.map((t) => (
              <span
                key={t}
                className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-fog"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-8">
            <p className="label text-[0.5625rem] text-fog/50">Sworn houses</p>
            <ul className="mt-3 space-y-2">
              {k.vassals.map((v) => (
                <li key={v.name} className="text-[0.8125rem] leading-snug text-fog">
                  <span className="text-parchment/90">{v.name}</span>
                  <span className="text-fog/60"> — {v.role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/[0.07] pt-5 text-[0.8125rem] italic leading-relaxed text-fog/80">
              {k.loreHook}
            </p>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function KingdomGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      {kingdoms.map((k, i) => (
        <motion.div
          key={k.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_OUT_EXPO }}
          className="[perspective:1400px]"
        >
          <KingdomCard k={k} index={i} />
        </motion.div>
      ))}
    </div>
  );
}
