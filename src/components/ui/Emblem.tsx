"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * The MIKERO SMP mark: a fractured hourglass inside a broken ring.
 *
 * Rebuilt as vector from the realm's original emblem so it stays crisp at any
 * size, themes itself from --accent, and can animate its fracture.
 */
export default function Emblem({
  className,
  animate = false,
  title = "MIKERO SMP emblem",
}: {
  className?: string;
  animate?: boolean;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("block", className)}
      role="img"
      aria-label={title}
      fill="none"
    >
      <defs>
        <linearGradient id="mk-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="52%" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="mk-arc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="60%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="mk-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="35%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* broken outer ring — four arcs with deliberate gaps */}
      <g stroke="url(#mk-arc)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M60 8 A52 52 0 0 1 112 60" />
        <path d="M112 60 A52 52 0 0 1 60 112" opacity="0.45" />
        <path d="M60 112 A52 52 0 0 1 8 60" />
        <path d="M8 60 A52 52 0 0 1 60 8" opacity="0.45" />
      </g>

      {/* cardinal ticks */}
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
        <path d="M60 2v7" />
        <path d="M60 111v7" />
        <path d="M2 60h7" />
        <path d="M111 60h7" />
      </g>

      {/* hourglass frame */}
      <path
        d="M32 26h56L64 60l24 34H32l24-34z"
        stroke="url(#mk-metal)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
      />
      {/* caps */}
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.92">
        <path d="M28 24.5h64" />
        <path d="M28 95.5h64" />
      </g>

      {/* upper sand */}
      <path d="M41 32h38L60 58z" fill="currentColor" opacity="0.16" />
      {/* lower sand */}
      <path d="M60 62 79 88H41z" fill="currentColor" opacity="0.28" />

      {/* the fracture through the waist */}
      <motion.g
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={animate ? { opacity: 0.25 } : false}
        animate={animate ? { opacity: [0.35, 1, 0.55, 1, 0.4] } : undefined}
        transition={
          animate
            ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      >
        <path d="M60 60 55.5 46l4-3.5-2 -8" />
        <path d="M55.5 46 49 41.5" />
        <path d="M60 60l5.5-12.5-3.5-4 3-7.5" />
        <path d="M60 60 56 72l3.5 3-3 9" />
        <path d="M56 72 49.5 76" />
        <path d="M60 60l5 11.5-2.5 4 3 7" />
      </motion.g>

      {/* the core light at the waist */}
      <motion.circle
        cx="60"
        cy="60"
        r="9"
        fill="url(#mk-core)"
        initial={animate ? { opacity: 0.6, scale: 0.9 } : false}
        animate={animate ? { opacity: [0.55, 1, 0.7, 1, 0.6], scale: [0.92, 1.08, 0.96, 1.1, 0.92] } : undefined}
        transition={
          animate ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" } : undefined
        }
        style={{ transformOrigin: "60px 60px" }}
      />
      <circle cx="60" cy="60" r="2.1" fill="#fff" opacity="0.95" />
    </svg>
  );
}
