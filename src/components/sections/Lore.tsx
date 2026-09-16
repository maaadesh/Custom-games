"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { loreChapters, loreFacts, worldIntro } from "@/content/lore";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/fx/Reveal";
import Counter from "@/components/fx/Counter";
import Button from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";
import { EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TONE = {
  overworld: "44 82% 62%",
  nether: "16 92% 58%",
  end: "270 82% 68%",
  all: "44 82% 62%",
} as const;

export default function Lore() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.4 });
  const glowY = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="lore" className="relative py-24 sm:py-32 lg:py-40">
      {/* faint constellation backdrop */}
      <div
        aria-hidden
        data-motion-decorative
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(60% 40% at 20% 10%, rgba(169,112,245,0.10), transparent 70%), radial-gradient(50% 40% at 85% 60%, rgba(227,192,118,0.08), transparent 70%)",
        }}
      />

      <SectionHeading
        eyebrow={worldIntro.eyebrow}
        lines={[worldIntro.title]}
        lede={worldIntro.lede}
      />

      {/* fact rail */}
      <Reveal subtle delay={0.15}>
        <dl className="mt-14 grid grid-cols-2 gap-px border border-stone/70 bg-stone/70 sm:grid-cols-4">
          {loreFacts.map((f) => (
            <div key={f.label} className="bg-obsidian px-5 py-7 sm:px-6">
              <dt className="label text-[0.5625rem] text-fog/60">{f.label}</dt>
              <dd className="display mt-3 text-[2.4rem] leading-none text-gold">
                {/^\d+$/.test(f.value) ? <Counter value={Number(f.value)} /> : f.value}
              </dd>
              <dd className="mt-2.5 text-[0.8125rem] leading-snug text-fog">{f.note}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* ---- timeline ---- */}
      <div ref={railRef} className="relative mt-20 lg:mt-28">
        {/* the rail */}
        <div
          aria-hidden
          className="absolute left-[13px] top-2 bottom-2 w-px bg-white/[0.08] sm:left-[15px] lg:left-1/2 lg:-translate-x-1/2"
        />
        <motion.div
          aria-hidden
          data-motion-decorative
          className="absolute left-[13px] top-2 w-px origin-top bg-gradient-to-b from-gold via-gold to-transparent sm:left-[15px] lg:left-1/2 lg:-translate-x-1/2"
          style={{ height: "calc(100% - 1rem)", scaleY: progress }}
        />
        {/* The travelling node rides a full-height wrapper, so a percentage
            translate maps cleanly onto the whole rail. */}
        <div
          aria-hidden
          data-motion-decorative
          className="pointer-events-none absolute left-[13px] top-2 h-[calc(100%-1rem)] w-px sm:left-[15px] lg:left-1/2"
        >
          <motion.span
            className="absolute left-0 top-0 block h-3 w-3 -translate-x-1/2 rounded-full bg-gold-bright shadow-[0_0_18px_5px_rgba(227,192,118,0.5)]"
            style={{ y: glowY }}
          />
        </div>

        <ol className="space-y-14 lg:space-y-24">
          {loreChapters.map((c, i) => {
            const tone = TONE[c.dimension];
            const right = i % 2 === 1;
            return (
              <li
                key={c.id}
                className={cn(
                  "relative pl-12 sm:pl-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0",
                )}
              >
                {/* node */}
                <span
                  aria-hidden
                  className="absolute left-[13px] top-2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border sm:left-[15px] lg:left-1/2"
                  style={{
                    background: c.status === "present" ? `hsl(${tone})` : "var(--color-void)",
                    borderColor: `hsl(${tone} / 0.8)`,
                  }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                  className={cn(
                    "lg:col-span-1",
                    right ? "lg:col-start-2 lg:pl-4" : "lg:col-start-1 lg:pr-4",
                  )}
                >
                  <div
                    className={cn(
                      "clip-corner relative border bg-gradient-to-b from-ink/80 to-obsidian/90 p-6 transition-colors duration-500 sm:p-8",
                      c.status === "present"
                        ? "border-gold/45 shadow-[0_0_60px_-24px_rgba(227,192,118,0.7)]"
                        : "border-stone/70",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="display text-[1.6rem] leading-none"
                        style={{ color: `hsl(${tone})` }}
                      >
                        {c.numeral}
                      </span>
                      <span className="label text-[0.5625rem] text-fog/60">{c.era}</span>
                      {c.status === "present" && (
                        <span className="border border-gold/50 bg-gold/10 px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-gold">
                          You are here
                        </span>
                      )}
                    </div>

                    <h3 className="display mt-4 text-[clamp(1.5rem,3.4vw,2.1rem)] leading-tight text-parchment">
                      {c.title}
                    </h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-parchment/80">
                      {c.summary}
                    </p>
                    <p className="mt-4 text-[0.875rem] leading-[1.75] text-fog">{c.detail}</p>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      <Reveal subtle className="mt-16 flex justify-center">
        <Button href="/lore" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
          Read the full chronicle
        </Button>
      </Reveal>
    </Section>
  );
}
