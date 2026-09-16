"use client";

import { type ElementType, type ReactNode } from "react";
import { motion } from "motion/react";
import { rise, riseSubtle, stagger, maskUp, VIEWPORT, VIEWPORT_EARLY } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Standard entrance wrapper. */
export function Reveal({
  children,
  className,
  delay = 0,
  subtle = false,
  early = false,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  subtle?: boolean;
  early?: boolean;
  as?: ElementType;
}) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      variants={subtle ? riseSubtle : rise}
      initial="hidden"
      whileInView="show"
      viewport={early ? VIEWPORT_EARLY : VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Staggers direct `<Reveal.Item>` children. */
export function RevealGroup({
  children,
  className,
  gap = 0.08,
  delay = 0,
  early = false,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  early?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={early ? VIEWPORT_EARLY : VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  subtle = false,
}: {
  children: ReactNode;
  className?: string;
  subtle?: boolean;
}) {
  return (
    <motion.div className={className} variants={subtle ? riseSubtle : rise}>
      {children}
    </motion.div>
  );
}

/**
 * Headline mask reveal — each line rises out of a clipped box.
 *
 * The in-view trigger has to live on the clipping parent: a line sitting at
 * translateY(110%) is fully clipped, so an observer on the line itself would
 * never fire and the headline would stay invisible forever.
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as = "h2",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: ElementType;
}) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.h2;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_EARLY}
      variants={stagger(0.09, delay)}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className={cn("block", lineClassName)} variants={maskUp}>
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
