import { site } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/fx/Reveal";
import { StepList } from "@/components/sections/ApplyPath";
import Button from "@/components/ui/Button";
import { Discord, ArrowRight } from "@/components/ui/Icons";

export default function Join() {
  return (
    <Section id="join" className="py-24 sm:py-32 lg:py-40">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Recruitment"
          lines={["Six steps from", "outsider to legend."]}
          lede="MIKERO SMP is curated, not open-door. The path is short and every stage gets a real answer from a real person."
        />
        <Reveal subtle delay={0.2} className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button
            href={site.discord.invite}
            variant="primary"
            icon={<Discord className="h-4 w-4" />}
          >
            Start in Discord
          </Button>
          <Button href="/apply" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
            Full requirements
          </Button>
        </Reveal>
      </div>

      <div className="mt-16 border border-stone/60 lg:mt-20">
        <StepList />
      </div>
    </Section>
  );
}
