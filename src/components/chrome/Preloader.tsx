"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import Emblem from "@/components/ui/Emblem";
import { useReducedMotion } from "@/lib/hooks";
import { EASE_OUT_EXPO, EASE_IN_OUT_QUINT } from "@/lib/motion";

const KEY = "mikero:intro-seen";
/** Hard ceiling. The intro can never hold the page longer than this. */
const MAX_MS = 2200;

/**
 * Whether this browsing session has already seen the intro.
 *
 * Decided once, on the first client read, and cached — so the answer is stable
 * for the life of the page and there is nothing to correct after mount.
 */
let firstVisit: boolean | null = null;

function readFirstVisit() {
  if (firstVisit !== null) return firstVisit;
  try {
    firstVisit = sessionStorage.getItem(KEY) !== "1";
    if (firstVisit) sessionStorage.setItem(KEY, "1");
  } catch {
    // storage blocked — treat as a first visit; the intro is short and skippable
    firstVisit = true;
  }
  return firstVisit;
}

const noopSubscribe = () => () => {};

/**
 * Cinematic entry: black → motes → emblem → light build → curtain lifts.
 *
 * Skipped entirely for repeat visits in the same session, for
 * prefers-reduced-motion, and the moment the visitor interacts. There is no
 * audio, and there is a hard timeout.
 */
export default function Preloader() {
  const reduced = useReducedMotion();
  const wanted = useSyncExternalStore(
    noopSubscribe,
    readFirstVisit,
    () => false,
  );
  const [dismissed, setDismissed] = useState(false);

  const show = wanted && !reduced && !dismissed;
  const dismiss = useCallback(() => setDismissed(true), []);

  useEffect(() => {
    if (!show) {
      document.documentElement.dataset.intro = "done";
      document.body.style.overflow = "";
      return;
    }

    document.documentElement.dataset.intro = "running";
    document.body.style.overflow = "hidden";

    const timer = setTimeout(dismiss, MAX_MS);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("pointerdown", dismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });
    window.addEventListener("wheel", dismiss, opts);
    window.addEventListener("touchstart", dismiss, opts);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchstart", dismiss);
      document.body.style.overflow = "";
    };
  }, [show, dismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          role="status"
          aria-live="polite"
          aria-label="Entering the realm"
        >
          {/* motes drifting up out of the dark */}
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 22 }).map((_, i) => {
              const left = (i * 37) % 100;
              const delay = (i % 7) * 0.08;
              const size = 1 + (i % 3);
              return (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-gold"
                  style={{ left: `${left}%`, bottom: "-4%", width: size, height: size }}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 0.85, 0], y: -320 - (i % 5) * 60 }}
                  transition={{ duration: 2.1, delay, ease: "easeOut" }}
                />
              );
            })}
          </div>

          {/* light build-up behind the emblem */}
          <motion.div
            aria-hidden
            className="absolute h-[520px] w-[520px]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.5, 0.28], scale: [0.5, 1.15, 1] }}
            transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
            style={{
              background:
                "radial-gradient(circle, rgba(227,192,118,0.5) 0%, rgba(169,112,245,0.14) 35%, transparent 68%)",
            }}
          />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.82, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.15, ease: EASE_OUT_EXPO, delay: 0.12 }}
            >
              <Emblem className="h-24 w-24 text-gold sm:h-28 sm:w-28" animate />
            </motion.div>

            <div className="mt-8 overflow-hidden">
              <motion.p
                className="display text-[1.35rem] tracking-[0.42em] text-parchment sm:text-[1.6rem]"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.55 }}
              >
                MIKERO SMP
              </motion.p>
            </div>

            {/* progress hairline */}
            <motion.div
              aria-hidden
              className="mt-7 h-px w-40 origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
            />
          </div>

          {/* curtain: two halves parting to reveal the world */}
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 z-10 bg-void"
            initial={{ height: "50%" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.85, ease: EASE_IN_OUT_QUINT }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-10 bg-void"
            initial={{ height: "50%" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.85, ease: EASE_IN_OUT_QUINT }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2 bg-gold-bright"
            initial={{ opacity: 0, scaleX: 0.2 }}
            exit={{ opacity: [0.9, 0], scaleX: 1 }}
            transition={{ duration: 0.85, ease: EASE_IN_OUT_QUINT }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
