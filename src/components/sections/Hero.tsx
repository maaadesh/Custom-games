"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import Atmosphere from "@/components/fx/Atmosphere";
import EmberField from "@/components/fx/EmberField";
import HeroScene from "@/components/sections/HeroScene";
import Button from "@/components/ui/Button";
import { Discord, YouTube, ArrowDown } from "@/components/ui/Icons";
import { EASE_OUT_EXPO } from "@/lib/motion";

const HEADLINES = [
  "The Nether Lords have awakened",
  "End Lords whisper from the void",
  "Overworld Kings forge new empires",
  "Three thrones stand empty",
  "Season I — Chapter IV",
];

/** Delay everything until the intro curtain has cleared. */
const T = 0.15;

export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-0 pt-28 sm:pt-32"
      aria-labelledby="hero-title"
    >
      {/* layer 0 — shader sky */}
      <Atmosphere theme="gold" intensity={0.95} className="pointer-events-none absolute inset-0 -z-30" />
      {/* layer 1 — parallax terrain */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <HeroScene />
      </div>
      {/* layer 2 — foreground embers */}
      <EmberField
        variant="ember"
        density={0.85}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {/* Copy scrim. The sky is bright by design, so the text gets its own
          ground rather than relying on the backdrop staying dark. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[78%] bg-gradient-to-t from-void via-void/85 to-transparent sm:h-[62%] sm:via-void/60"
      />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
        {/* eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: T }}
          className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-7"
        >
          <span className="label flex items-center gap-3 text-gold/80">
            {/* the rule reads as a lead-in on one line; once the kicker wraps
                it just knocks the two lines out of alignment, so it goes */}
            <span aria-hidden className="hidden h-px w-10 bg-gold/50 sm:block" />
            Season I · Chronos Realm
          </span>
          <span className="label text-parchment/45">Minecraft Java {site.server.version}</span>
        </motion.div>

        {/* the title */}
        <h1 id="hero-title" className="display text-parchment">
          <span className="block overflow-hidden">
            <motion.span
              className="block text-[clamp(3.6rem,16.5vw,12.5rem)] leading-[0.82] tracking-[-0.02em]"
              initial={{ y: "104%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.25, ease: EASE_OUT_EXPO, delay: T + 0.08 }}
            >
              MIKERO
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block bg-gradient-to-b from-gold-bright via-gold to-gold-deep bg-clip-text text-[clamp(3.6rem,16.5vw,12.5rem)] leading-[0.82] tracking-[0.02em] text-transparent"
              initial={{ y: "104%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.25, ease: EASE_OUT_EXPO, delay: T + 0.16 }}
            >
              SMP
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: T + 0.5 }}
          className="mt-8 grid gap-9 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-14"
        >
          <div className="max-w-2xl">
            <p className="text-balance-tight text-[1.0625rem] leading-[1.7] text-parchment/85 sm:text-[1.1875rem] lg:text-[1.25rem]">
              {site.heroLine}
            </p>
            <p className="label mt-5 text-gold/80">{site.tagline}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Button
              href={site.discord.invite}
              variant="primary"
              size="lg"
              icon={<Discord className="h-4 w-4" />}
            >
              Join MIKERO SMP
            </Button>
            <Button
              href={site.youtube.url}
              variant="outline"
              size="lg"
              icon={<YouTube className="h-4 w-4" />}
            >
              Watch MIKERO
            </Button>
          </div>
        </motion.div>
      </div>

      {/* headline ticker — the realm's live wire */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: T + 0.8 }}
        className="relative border-y border-gold/15 bg-void/55 backdrop-blur-sm"
      >
        <div className="flex overflow-hidden py-2.5">
          <div
            data-motion-decorative
            className="flex shrink-0 animate-[marquee-x_46s_linear_infinite] items-center gap-10 pr-10 motion-reduce:animate-none"
          >
            {[...HEADLINES, ...HEADLINES].map((h, i) => (
              <span key={i} className="label flex shrink-0 items-center gap-4 text-gold/70">
                <span aria-hidden className="h-1 w-1 rotate-45 bg-gold/60" />
                {h}
              </span>
            ))}
          </div>
          <div
            aria-hidden
            data-motion-decorative
            className="flex shrink-0 animate-[marquee-x_46s_linear_infinite] items-center gap-10 pr-10 motion-reduce:hidden"
          >
            {[...HEADLINES, ...HEADLINES].map((h, i) => (
              <span key={i} className="label flex shrink-0 items-center gap-4 text-gold/70">
                <span aria-hidden className="h-1 w-1 rotate-45 bg-gold/60" />
                {h}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#world"
        aria-label="Scroll to the world"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: T + 1.1, duration: 0.8 }}
        className="absolute bottom-20 right-5 z-10 hidden flex-col items-center gap-3 text-fog/60 transition-colors hover:text-gold focus-ring sm:right-8 lg:right-12 lg:flex"
      >
        <span className="label [writing-mode:vertical-rl] text-[0.5625rem]">Enter the realm</span>
        <motion.span
          data-motion-decorative
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
