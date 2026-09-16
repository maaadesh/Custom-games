import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, MaskLines } from "@/components/fx/Reveal";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label inline-flex items-center gap-3", className)}>
      <span
        aria-hidden
        className="h-px w-8 bg-[color-mix(in_oklab,var(--accent)_60%,transparent)]"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  lines,
  lede,
  align = "left",
  className,
  id,
}: {
  eyebrow?: string;
  lines: ReactNode[];
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={cn(
        "relative",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal subtle className={cn("mb-6", align === "center" && "flex justify-center")}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <MaskLines
        as="h2"
        lines={lines}
        className="display text-balance-tight text-[clamp(2.1rem,6.2vw,4.6rem)] text-parchment"
      />
      {lede && (
        <Reveal subtle delay={0.15}>
          <p
            className={cn(
              "mt-7 max-w-2xl text-[0.975rem] leading-[1.75] text-fog sm:text-[1.0625rem]",
              align === "center" && "mx-auto",
            )}
            id={id}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  as: Tag = "section",
  bleed = false,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  bleed?: boolean;
  labelledBy?: string;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative", !bleed && "px-5 sm:px-8 lg:px-12", className)}
    >
      {bleed ? children : <div className="mx-auto w-full max-w-[1400px]">{children}</div>}
    </Tag>
  );
}

/** Hairline divider that fades at both ends. */
export function Rule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rule-x h-px w-full", className)} />;
}
