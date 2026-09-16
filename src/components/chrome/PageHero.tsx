import type { ReactNode } from "react";
import Atmosphere, { type AtmoTheme } from "@/components/fx/Atmosphere";
import EmberField from "@/components/fx/EmberField";
import { MaskLines, Reveal } from "@/components/fx/Reveal";
import { Eyebrow } from "@/components/ui/Section";

/**
 * Inner-page masthead. Same visual language as the home hero at a third of
 * the height, so navigating deeper never feels like leaving the site.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  theme = "gold",
  ember = "dust",
  children,
}: {
  eyebrow: string;
  title: string[];
  lede?: ReactNode;
  theme?: AtmoTheme;
  ember?: "ember" | "dust" | "void";
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
      <Atmosphere theme={theme} intensity={0.85} className="absolute inset-0 -z-20" />
      <EmberField variant={ember} density={0.5} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-void/45 to-transparent" />

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal subtle className="mb-6">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <MaskLines
          as="h1"
          lines={title}
          className="display text-[clamp(2.6rem,8.4vw,6.4rem)] leading-[0.88] text-parchment"
        />
        {lede && (
          <Reveal subtle delay={0.15}>
            <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.7] text-parchment/80">
              {lede}
            </p>
          </Reveal>
        )}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
