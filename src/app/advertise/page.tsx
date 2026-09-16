import type { Metadata } from "next";
import { site } from "@/content/site";
import { advertise } from "@/content/creators";
import { advertiseFields } from "@/content/forms";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule, SectionHeading } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import Form from "@/components/forms/Form";

export const metadata: Metadata = {
  title: "Advertiser Portal",
  description:
    "A limited number of reviewed placements for servers, tools and creators relevant to the MIKERO SMP community.",
  alternates: { canonical: "/advertise" },
  openGraph: {
    title: `Advertiser Portal — ${site.brand}`,
    description: "Every submission is reviewed manually before it goes live.",
    url: "/advertise",
  },
  robots: { index: true, follow: true },
};

export default function AdvertisePage() {
  return (
    <>
      <PageHero
        eyebrow={advertise.eyebrow}
        title={["Advertise", "to the realm."]}
        lede={advertise.lede}
        theme="overworld"
      />
      <Rule />

      <Section className="py-20 sm:py-28">
        <SectionHeading eyebrow="Placements" lines={["What's available."]} />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-3" gap={0.08}>
          {advertise.placements.map((p, i) => (
            <RevealItem key={p.name}>
              <div className="clip-corner h-full border border-stone/70 bg-obsidian/70 p-7 sm:p-8">
                <span className="label text-[0.5625rem] text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-[1.25rem] leading-tight text-parchment">
                  {p.name}
                </h3>
                <p className="mt-3.5 text-[0.9375rem] leading-[1.7] text-fog">{p.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Rule />

      <Section className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Submit" lines={["Tell us what", "you want to run."]} />
            <Reveal subtle delay={0.15}>
              <ul className="mt-8 space-y-3.5 border-l border-gold/25 pl-6">
                {advertise.terms.map((t) => (
                  <li key={t} className="text-[0.875rem] leading-relaxed text-fog">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="clip-corner border border-stone/70 bg-obsidian/60 p-6 sm:p-9">
            <Form
              form="advertise"
              fields={advertiseFields}
              submitLabel="Submit enquiry"
              successTitle="Enquiry received."
              successBody="A person reviews every submission before anything goes live. We'll reply by email."
              consent={`By submitting you accept ${site.brand}'s advertising guidelines, and that ${site.brand} may modify, reject or remove advertisements at any time.`}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
