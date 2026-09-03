import type { Metadata } from "next";
import { site } from "@/content/site";
import { creatorKit } from "@/content/creators";
import { creatorFields } from "@/content/forms";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule, SectionHeading } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/fx/Reveal";
import Form from "@/components/forms/Form";
import Button from "@/components/ui/Button";
import { YouTube, Check } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Creator Programme",
  description:
    "Film inside the Chronos Realm. Story access, guaranteed event slots, brand assets and cross-promotion for Minecraft creators joining MIKERO SMP.",
  alternates: { canonical: "/creators" },
  openGraph: {
    title: `Creator Programme — ${site.brand}`,
    description: "A world with a story already running underneath it.",
    url: "/creators",
  },
};

export default function CreatorsPage() {
  return (
    <>
      <PageHero
        eyebrow={creatorKit.eyebrow}
        title={["Film in", "the realm."]}
        lede={creatorKit.lede}
        theme="end"
        ember="void"
      >
        <Button
          href={site.youtube.url}
          variant="outline"
          size="lg"
          icon={<YouTube className="h-4 w-4" />}
        >
          See the channel
        </Button>
      </PageHero>

      <Rule />

      <Section className="py-20 sm:py-28">
        <SectionHeading eyebrow="What you get" lines={["The kit."]} />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2" gap={0.08}>
          {creatorKit.perks.map((p) => (
            <RevealItem key={p.title}>
              <div className="clip-corner h-full border border-stone/70 bg-obsidian/70 p-7 sm:p-8">
                <h3 className="font-mono text-[0.8125rem] uppercase tracking-[0.16em] text-gold">
                  {p.title}
                </h3>
                <p className="mt-4 text-[0.9375rem] leading-[1.7] text-fog">{p.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Rule />

      <Section className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Apply" lines={["Pitch us", "an episode."]} />
            <ul className="mt-8 space-y-4">
              {creatorKit.requirements.map((r) => (
                <li key={r} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-fog">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="clip-corner border border-stone/70 bg-obsidian/60 p-6 sm:p-9">
            <Form
              form="creator"
              fields={creatorFields}
              submitLabel="Send pitch"
              successTitle="Pitch received."
              successBody="We'll come back to you in Discord. Make sure your username there matches what you sent."
            />
          </div>
        </div>
      </Section>
    </>
  );
}
