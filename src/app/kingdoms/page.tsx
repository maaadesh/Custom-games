import type { Metadata } from "next";
import { site } from "@/content/site";
import { kingdoms } from "@/content/kingdoms";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule } from "@/components/ui/Section";
import { KingdomCard } from "@/components/sections/KingdomCard";
import { Reveal } from "@/components/fx/Reveal";
import Button from "@/components/ui/Button";
import { Discord } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Kingdoms",
  description:
    "The three ruling dynasties of the Chronos Realm — Overworld Kings, Nether Lords and End Lords. Sigils, territory, doctrine and the thrones still waiting to be claimed.",
  alternates: { canonical: "/kingdoms" },
  openGraph: {
    title: `Kingdoms — ${site.brand}`,
    description:
      "Three dynasties, three dimensions, three empty thrones. Pick the house whose way of winning you want to play.",
    url: "/kingdoms",
  },
};

export default function KingdomsPage() {
  return (
    <>
      <PageHero
        eyebrow="The dynasties"
        title={["Three houses.", "Three empty thrones."]}
        lede="Each dimension answers to one ruling house. None of them has crowned a ruler in Season I, which means every seat on this page is genuinely open."
      />

      <Rule />

      <Section className="py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-3">
          {kingdoms.map((k, i) => (
            <div key={k.id} className="[perspective:1400px]">
              <KingdomCard k={k} index={i} />
            </div>
          ))}
        </div>

        <Reveal subtle className="mt-16 flex flex-col items-center gap-5 text-center">
          <h2 className="display text-[clamp(1.6rem,3.6vw,2.4rem)] text-parchment">
            Swear to one. Or start a rival house.
          </h2>
          <p className="max-w-xl text-[0.9375rem] leading-relaxed text-fog">
            Dynasty choice happens after your application is accepted, and it is
            not permanent — houses change hands, and so do their members.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/apply" variant="primary">
              Apply to join
            </Button>
            <Button
              href={site.discord.invite}
              variant="outline"
              icon={<Discord className="h-4 w-4" />}
            >
              Ask in Discord
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
