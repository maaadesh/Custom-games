import { Section, SectionHeading } from "@/components/ui/Section";
import { KingdomGrid } from "@/components/sections/KingdomCard";
import Button from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/fx/Reveal";

export default function Kingdoms() {
  return (
    <Section id="kingdoms" className="py-24 sm:py-32 lg:py-40">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Three dynasties"
          lines={["Three thrones.", "None of them taken."]}
          lede="Each dimension answers to one ruling house. Every seat is currently empty — Season I has not crowned anyone. Pick the house whose way of winning you actually want to play."
        />
        <Reveal subtle delay={0.2} className="shrink-0">
          <Button href="/kingdoms" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
            Full kingdom archive
          </Button>
        </Reveal>
      </div>

      <div className="mt-16 lg:mt-20">
        <KingdomGrid />
      </div>
    </Section>
  );
}
