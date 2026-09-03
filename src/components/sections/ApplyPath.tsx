"use client";

import { motion } from "motion/react";
import { applicationSteps, requirements } from "@/content/apply";
import { RevealGroup, RevealItem } from "@/components/fx/Reveal";
import { Check } from "@/components/ui/Icons";
import { EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";

/** The six steps from outsider to sworn player. */
export function StepList({ compact = false }: { compact?: boolean }) {
  const steps = compact ? applicationSteps.slice(0, 6) : applicationSteps;
  return (
    <ol className="relative grid gap-px bg-stone/60 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <motion.li
          key={s.step}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: i * 0.07, ease: EASE_OUT_EXPO }}
          className="group relative bg-obsidian p-7 transition-colors duration-500 hover:bg-ink sm:p-8"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-bright to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          />
          <span className="display text-[2.6rem] leading-none text-stone transition-colors duration-500 group-hover:text-gold/60">
            {s.step}
          </span>
          <h3 className="mt-5 font-mono text-[0.8125rem] uppercase tracking-[0.16em] text-parchment">
            {s.title}
          </h3>
          <p className="mt-3 text-[0.875rem] leading-[1.7] text-fog">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/** What you need before you apply. */
export function Requirements() {
  return (
    <RevealGroup className="grid gap-4 sm:grid-cols-2" gap={0.08}>
      {requirements.map((r) => (
        <RevealItem key={r.title}>
          <div className="clip-corner-sm flex h-full gap-4 border border-stone/70 bg-obsidian/70 p-5 sm:p-6">
            <span
              aria-hidden
              className={
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border " +
                (r.hard
                  ? "border-gold/50 text-gold"
                  : "border-stone text-fog/60")
              }
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-parchment">
                {r.title}
                {!r.hard && (
                  <span className="ml-2 text-[0.625rem] normal-case tracking-normal text-fog/50">
                    (recommended)
                  </span>
                )}
              </p>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-fog">{r.text}</p>
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export { VIEWPORT };
