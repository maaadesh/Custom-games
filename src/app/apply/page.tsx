import type { Metadata } from "next";
import { site } from "@/content/site";
import { applyIntro, expectations, referral, faq } from "@/content/apply";
import { applyFields } from "@/content/forms";
import PageHero from "@/components/chrome/PageHero";
import { Section, Rule, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { StepList, Requirements } from "@/components/sections/ApplyPath";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import Form from "@/components/forms/Form";
import Button from "@/components/ui/Button";
import ServerPill from "@/components/chrome/ServerPill";
import { Discord, Check } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Apply to join",
  description:
    "Apply to play on MIKERO SMP. Requirements, the six-step path from application to your first hold, and what the realm expects from you once you are in.",
  alternates: { canonical: "/apply" },
  openGraph: {
    title: `Apply to join — ${site.brand}`,
    description:
      "Season I is open and no throne has been claimed. Here is how you get in.",
    url: "/apply",
  },
};

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow={applyIntro.eyebrow}
        title={["Apply to join", "MIKERO SMP."]}
        lede={applyIntro.lede}
        theme="overworld"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={site.discord.invite}
            variant="primary"
            size="lg"
            icon={<Discord className="h-4 w-4" />}
          >
            Join the Discord
          </Button>
          <ServerPill />
        </div>
      </PageHero>

      <Rule />

      {/* ---- requirements ---- */}
      <Section className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Before you apply"
          lines={["What you need."]}
          lede="Short list. All of it is enforced."
        />
        <div className="mt-12">
          <Requirements />
        </div>
      </Section>

      <Rule />

      {/* ---- the path ---- */}
      <Section className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="The path"
          lines={["Six steps from", "outsider to legend."]}
        />
        <div className="mt-12 border border-stone/60">
          <StepList />
        </div>
      </Section>

      <Rule />

      {/* ---- expectations ---- */}
      <Section className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {expectations.map((e) => (
            <Reveal key={e.title}>
              <div className="clip-corner h-full border border-stone/70 bg-obsidian/70 p-8 sm:p-10">
                <h2 className="display text-[clamp(1.5rem,3vw,2rem)] text-parchment">
                  {e.title}
                </h2>
                <ul className="mt-7 space-y-4">
                  {e.items.map((i) => (
                    <li key={i} className="flex gap-4 text-[0.9375rem] leading-relaxed text-fog">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Rule />

      {/* ---- the form ---- */}
      <Section id="form" className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Application"
              lines={["Tell us who", "you'll be."]}
              lede="Six fields. A person reads every one of them and you get an answer in Discord."
            />
            <div className="mt-8 space-y-4 border-l border-gold/25 pl-6">
              <p className="text-[0.875rem] leading-relaxed text-fog">
                Applications are reviewed manually. Turnaround depends on how many
                are in the queue — chase it in Discord if you have not heard back.
              </p>
              <p className="text-[0.875rem] leading-relaxed text-fog">
                You do not need to commit to a dynasty now. Pick &ldquo;undecided&rdquo;
                and choose once you have seen the map.
              </p>
            </div>
          </div>

          <div className="clip-corner border border-stone/70 bg-obsidian/60 p-6 sm:p-9">
            <Form
              form="apply"
              fields={applyFields}
              submitLabel="Send application"
              successTitle="Application sent."
              successBody="It is in the queue. Join the Discord with the same username so staff can reach you with the decision."
              consent="By applying you agree to follow the realm's code. We use what you send here to review your application and contact you about it — nothing else."
            />
          </div>
        </div>
      </Section>

      <Rule />

      {/* ---- referrals ---- */}
      <Section id="referrals" className="py-20 sm:py-28">
        <Reveal>
          <div className="clip-corner border border-stone/70 bg-gradient-to-br from-gold/[0.06] to-obsidian p-8 sm:p-12">
            <Eyebrow>Referrals</Eyebrow>
            <h2 className="display mt-6 text-[clamp(1.7rem,4vw,2.6rem)] text-parchment">
              {referral.title}
            </h2>
            <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.7] text-fog">
              {referral.text}
            </p>
            <p className="mt-4 max-w-2xl text-[0.8125rem] leading-relaxed text-fog/70">
              {referral.note}
            </p>
          </div>
        </Reveal>
      </Section>

      <Rule />

      {/* ---- connect + faq ---- */}
      <Section id="connect" className="py-20 sm:py-28">
        <SectionHeading eyebrow="Questions" lines={["Before you ask."]} />
        <RevealGroup className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]" gap={0.06}>
          {faq.map((f) => (
            <RevealItem key={f.q}>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 focus-ring">
                  <h3 className="font-display text-[1.0625rem] uppercase tracking-wide text-parchment sm:text-[1.1875rem]">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden
                    className="relative h-4 w-4 shrink-0 text-gold transition-transform duration-500 group-open:rotate-45"
                  >
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-[0.9375rem] leading-[1.75] text-fog">
                  {f.a}
                </p>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal subtle className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="label text-fog/60">Connect with</p>
          <ServerPill />
          <p className="max-w-md text-[0.8125rem] leading-relaxed text-fog/70">
            Minecraft {site.server.edition} {site.server.version}. Bedrock is not
            supported. The dot shows what the server reports right now.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
