"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import MagneticButton from "@/components/fx/MagneticButton";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline" | "discord";

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  icon?: ReactNode;
  magnetic?: boolean;
  size?: "md" | "lg";
  /**
   * Full width on narrow screens, intrinsic from `sm` up. On by default —
   * a thumb-width CTA is the right shape on a phone almost everywhere.
   */
  stretch?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.22em] transition-[color,background-color,border-color,box-shadow] duration-300 focus-ring select-none";

const sizes = {
  md: "px-6 py-3.5",
  lg: "px-8 py-4.5 sm:px-10 sm:py-5 text-xs",
};

const variants: Record<Variant, string> = {
  primary:
    "clip-corner-sm bg-gold text-void hover:bg-gold-bright shadow-[0_0_0_1px_rgba(227,192,118,0.5),0_18px_50px_-18px_rgba(227,192,118,0.65)] hover:shadow-[0_0_0_1px_rgba(247,223,164,0.8),0_22px_60px_-16px_rgba(227,192,118,0.85)]",
  outline:
    "clip-corner-sm border border-stone bg-white/[0.02] text-parchment hover:border-gold/60 hover:text-gold-bright hover:bg-gold/[0.06]",
  ghost:
    "text-fog hover:text-parchment",
  discord:
    "clip-corner-sm bg-[#5865F2] text-white hover:bg-[#4752c4] shadow-[0_18px_50px_-18px_rgba(88,101,242,0.8)]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external,
  className,
  icon,
  magnetic = true,
  size = "md",
  stretch,
  onClick,
  ...rest
}: Props) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const wide = stretch ?? variant !== "ghost";
  const cls = cn(base, sizes[size], variants[variant], wide && "w-full sm:w-auto", className);

  const inner = (
    <>
      {/* light sweep on hover */}
      {variant !== "ghost" && (
        <span
          aria-hidden
          data-motion-decorative
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-none group-hover/btn:animate-[sweep_0.9s_ease-out] group-hover/btn:opacity-100"
        />
      )}
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10 shrink-0">{icon}</span>}
    </>
  );

  const node = isExternal ? (
    <a
      href={href}
      className={cls}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      {...rest}
    >
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} onClick={onClick} {...rest}>
      {inner}
    </Link>
  );

  return magnetic ? (
    <MagneticButton className={cn("inline-flex", wide && "flex w-full sm:w-auto")}>
      {node}
    </MagneticButton>
  ) : (
    node
  );
}
