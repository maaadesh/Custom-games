"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline gold progress bar pinned under the nav. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      data-motion-decorative
      style={{ scaleX: x }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px origin-left bg-gradient-to-r from-gold-deep via-gold-bright to-gold-deep"
    />
  );
}
