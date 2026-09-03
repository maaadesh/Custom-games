"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion, usePerfTier, useFinePointer } from "@/lib/hooks";

/**
 * A soft light that follows a fine pointer. Not a custom cursor — the real
 * cursor is untouched, so nothing about usability changes.
 */
export default function CursorGlow() {
  const reduced = useReducedMotion();
  const tier = usePerfTier();
  const fine = useFinePointer();
  const enabled = fine && !reduced && tier !== "low";
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 180, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 180, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      data-motion-decorative
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-[65] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
    >
      <div
        className="h-full w-full opacity-[0.13]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent) 85%, transparent) 0%, transparent 62%)",
        }}
      />
    </motion.div>
  );
}
