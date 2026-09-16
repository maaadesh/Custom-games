import type { Metadata } from "next";
import { site } from "@/content/site";
import { events } from "@/content/events";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule, SectionHeading } from "@/components/ui/Section";
import { EventCard } from "@/components/sections/Events";
import { Reveal } from "@/components/fx/Reveal";
import Button from "@/components/ui/Button";
import { Discord } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Throne Trials, Nether sieges, the Grand Market and gate runs — the scheduled events that decide who holds what on MIKERO SMP.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: `Events — ${site.brand}`,
    description:
      "Declared, scheduled, and permanent in the chronicle. Here is what is worth showing up for.",
    url: "/events",
  },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Season I calendar"
        title={["Everything worth", "showing up for."]}
        lede="Events are declared in advance with the terms attached. You always know what you are fighting for before you commit to it."
        theme="nether"
        ember="ember"
      />
      <Rule />

      <Section className="py-20 sm:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((e, i) => (
            <div key={e.id} className="[perspective:1200px]">
              <EventCard e={e} index={i} />
            </div>
          ))}
        </div>
      </Section>

      <Rule />

      <Section className="py-20 sm:py-28">
        <SectionHeading
          align="center"
          eyebrow="How scheduling works"
          lines={["Dates land in Discord first."]}
          lede="This page reflects what has been announced. When a date is set it appears here with a live countdown — until then it says so rather than inventing one."
        />
        <Reveal subtle className="mt-10 flex justify-center">
          <Button
            href={site.discord.invite}
            variant="discord"
            size="lg"
            icon={<Discord className="h-4 w-4" />}
          >
            Get announcements
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
