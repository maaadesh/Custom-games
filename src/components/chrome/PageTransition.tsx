"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Route change: a short dimensional wipe plus a content lift.
 *
 * Kept under 450ms on purpose — navigation has to stay responsive. This is a
 * transition, not a cutscene.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      >
        {/* energy wipe that sweeps across on entry */}
        <motion.span
          aria-hidden
          data-motion-decorative
          className="pointer-events-none fixed inset-0 z-[80] origin-left"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          style={{
            background:
              "linear-gradient(90deg, rgba(4,5,10,0) 0%, rgba(4,5,10,0.96) 18%, rgba(4,5,10,0.96) 82%, rgba(227,192,118,0.5) 99%, rgba(247,223,164,0.9) 100%)",
          }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
