"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  strength?: number;
  /** Adds a pointer-tracked specular glow. */
  sheen?: boolean;
}

/**
 * 3D hover tilt with a pointer-tracked glow.
 *
 * The glow position is written straight to CSS custom properties rather than
 * bound through the animation system — it is a paint hint, not an animation,
 * and this keeps it off the main thread's animation bookkeeping entirely.
 */
export default function TiltCard({
  children,
  className,
  strength = 7,
  sheen = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 240, damping: 26 });
  const sy = useSpring(my, { stiffness: 240, damping: 26 });

  const rotateY = useTransform(sx, [0, 1], [-strength, strength]);
  const rotateX = useTransform(sy, [0, 1], [strength, -strength]);

  useMotionValueEvent(sx, "change", (v) =>
    ref.current?.style.setProperty("--gx", `${v * 100}%`),
  );
  useMotionValueEvent(sy, "change", (v) =>
    ref.current?.style.setProperty("--gy", `${v * 100}%`),
  );

  const onMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  if (reduced) {
    return <div className={cn("relative", className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
        ["--gx" as string]: "50%",
        ["--gy" as string]: "50%",
      }}
      className={cn("relative [transform-style:preserve-3d]", className)}
    >
      {children}
      {sheen && (
        <>
          <span
            aria-hidden
            data-motion-decorative
            className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(260px circle at var(--gx) var(--gy), color-mix(in oklab, var(--accent, #e3c076) 20%, transparent), transparent 62%)",
            }}
          />
          <span
            aria-hidden
            data-motion-decorative
            className="pointer-events-none absolute inset-y-0 -left-1/3 z-30 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 group-hover:animate-[sweep_1.1s_ease-out] group-hover:opacity-100"
          />
        </>
      )}
    </motion.div>
  );
}
