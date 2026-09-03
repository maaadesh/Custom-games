import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The standard content surface: hairline border, clipped corner, faint inner
 * light. Deliberately not a rounded card.
 */
export default function Panel({
  children,
  className,
  interactive = false,
  corner = true,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  corner?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative border border-stone/80 bg-gradient-to-b from-ink/90 to-obsidian/95",
        corner && "clip-corner",
        interactive &&
          "transition-colors duration-500 hover:border-[color-mix(in_oklab,var(--accent)_45%,var(--color-stone))]",
        className,
      )}
    >
      {/* top inner highlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      {children}
    </div>
  );
}
