"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import { useReducedMotion } from "@/lib/hooks";

interface Props {
  children: ReactNode;
  /** Positive moves slower than scroll, negative moves faster. */
  speed?: number;
  className?: string;
  /** Also scale slightly across the scroll range. */
  scale?: [number, number];
  /** Also fade across the scroll range. */
  fade?: boolean;
}

/** Scroll-linked translation. Springs the value so it never feels mechanical. */
export default function Parallax({
  children,
  speed = 0.2,
  className,
  scale,
  fade,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawScroll = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollYProgress = useMotionValue(0);
  useMotionValueEvent(rawScroll.scrollYProgress, "change", (v) => scrollYProgress.set(v));

  const raw = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  const y = useSpring(raw, { stiffness: 90, damping: 26, mass: 0.4 });
  const s = useTransform(scrollYProgress, [0, 0.5, 1], scale ? [scale[0], scale[1], scale[0]] : [1, 1, 1]);
  const o = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], fade ? [0, 1, 1, 0] : [1, 1, 1, 1]);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ y, scale: s, opacity: o, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}
