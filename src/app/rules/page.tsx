import type { Metadata } from "next";
import { site } from "@/content/site";
import { ruleGroups, rulesFooter } from "@/content/rules";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule } from "@/components/ui/Section";
import { Reveal } from "@/components/fx/Reveal";
import Button from "@/components/ui/Button";
import { Discord } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Rules & Code",
  description:
    "The code every player on MIKERO SMP agrees to: fair play, respect, conduct and how the world itself is treated.",
  alternates: { canonical: "/rules" },
  openGraph: {
    title: `Rules & Code — ${site.brand}`,
    description: "Short list. Enforced. Read it before you connect.",
    url: "/rules",
  },
};

export default function RulesPage() {
  return (
    <>
      <PageHero
        eyebrow="The realm's code"
        title={["Rules."]}
        lede="Rivalry in-world is the entire point. Everything below exists so that rivalry stays worth having."
      />
      <Rule />

      <Section className="py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-2">
          {ruleGroups.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.06}>
              <section className="clip-corner h-full border border-stone/70 bg-obsidian/70 p-7 sm:p-9">
                <span className="label text-[0.5625rem] text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="display mt-4 text-[clamp(1.35rem,2.8vw,1.85rem)] leading-tight text-parchment">
                  {g.title}
                </h2>
                <p className="mt-3 text-[0.875rem] italic leading-relaxed text-fog/80">
                  {g.intro}
                </p>
                <ul className="mt-6 space-y-3">
                  {g.rules.map((r) => (
                    <li
                      key={r}
                      className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-fog"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold/70"
                      />
                      {r}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal subtle className="mt-14">
          <div className="clip-corner border border-gold/30 bg-gold/[0.04] p-7 sm:p-9">
            <p className="max-w-3xl text-[0.9375rem] leading-[1.75] text-parchment/85">
              {rulesFooter}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                href={site.discord.invite}
                variant="primary"
                icon={<Discord className="h-4 w-4" />}
              >
                I accept — enter the realm
              </Button>
              <Button href="/apply" variant="outline">
                Apply to join
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
