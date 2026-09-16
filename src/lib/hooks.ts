"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  useScroll,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import type { RefObject } from "react";

/* ------------------------------------------------------------------ *
 * Media queries — subscribed, not sampled once, and read through
 * useSyncExternalStore so nothing has to be corrected after mount.
 * ------------------------------------------------------------------ */

const noopSubscribe = () => () => {};

function subscribeQuery(query: string) {
  return (cb: () => void) => {
    if (typeof window === "undefined" || !window.matchMedia) return () => {};
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

function matches(query: string) {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia(query).matches
  );
}

export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    subscribeQuery(query),
    () => matches(query),
    () => serverValue,
  );
}

export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export const useFinePointer = () => useMediaQuery("(pointer: fine)");

/* ------------------------------------------------------------------ *
 * Performance tier — decides particle counts and whether WebGL runs.
 * Deliberately conservative: a beautiful site that stutters is a bad site.
 * ------------------------------------------------------------------ */

export type PerfTier = "high" | "medium" | "low";

let cachedTier: PerfTier | null = null;

function detectTier(): PerfTier {
  if (cachedTier) return cachedTier;
  if (typeof window === "undefined") return "medium";

  const cores = navigator.hardwareConcurrency ?? 4;
  // deviceMemory is Chromium-only; treat "unknown" as adequate.
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const coarse = matches("(pointer: coarse)");
  const narrow = window.innerWidth < 820;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;

  let tier: PerfTier;
  if (conn?.saveData || (conn?.effectiveType ?? "").includes("2g")) {
    tier = "low";
  } else if (cores <= 2 || mem <= 2) {
    // Only genuinely weak hardware drops to "low" — a 4-core laptop still
    // renders one fullscreen shader comfortably at reduced resolution.
    tier = "low";
  } else if (cores <= 6 || mem <= 6 || (coarse && narrow)) {
    tier = "medium";
  } else {
    tier = coarse ? "medium" : "high";
  }

  cachedTier = tier;
  return tier;
}

export function usePerfTier(): PerfTier {
  const reduced = useReducedMotion();
  const detected = useSyncExternalStore(
    noopSubscribe,
    detectTier,
    () => "medium" as PerfTier,
  );
  return reduced ? "low" : detected;
}

/* ------------------------------------------------------------------ *
 * Mounted — for anything that must not render during SSR.
 * ------------------------------------------------------------------ */

export function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/* ------------------------------------------------------------------ *
 * Is the element on screen? Used to pause offscreen animation loops.
 * ------------------------------------------------------------------ */

export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "200px",
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/* ------------------------------------------------------------------ *
 * Document visibility — pause loops when the tab is hidden.
 * ------------------------------------------------------------------ */

function subscribeVisibility(cb: () => void) {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

export function usePageVisible() {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === "visible",
    () => true,
  );
}

/* ------------------------------------------------------------------ *
 * Scroll progress, mirrored into a plain motion value.
 *
 * Binding a `useScroll` value straight to a style lets the browser take over
 * with a native scroll timeline. Inside a sticky container that timeline is
 * measured against the wrong element and the mapping desynchronises, so every
 * scroll-linked style in this project reads progress through here instead.
 * ------------------------------------------------------------------ */

export function useSafeScrollProgress(
  ref: RefObject<HTMLElement | null>,
  offset: [string, string],
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref,
    // motion's own types are narrower than the string forms it accepts
    offset: offset as never,
  });
  const mirrored = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => mirrored.set(v));
  return mirrored;
}
