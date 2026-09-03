import type { Variants } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT_QUINT = [0.83, 0, 0.17, 1] as const;

/** Standard section entrance — used everywhere so the site feels like one system. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

export const riseSubtle: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Blur-to-sharp cinematic image reveal. */
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.14, filter: "blur(18px) saturate(0.4)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px) saturate(1)",
    transition: { duration: 1.5, ease: EASE_OUT_EXPO },
  },
};

/** Mask wipe used for headline reveals. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.05, ease: EASE_OUT_EXPO } },
};

export const VIEWPORT = { once: true, amount: 0.25 } as const;
export const VIEWPORT_EARLY = { once: true, amount: 0.1 } as const;
