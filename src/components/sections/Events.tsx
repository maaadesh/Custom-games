"use client";

import { useEffect, useState } from "react";
import { events, type RealmEvent } from "@/content/events";
import { kingdomById } from "@/content/kingdoms";
import { site } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import TiltCard from "@/components/fx/TiltCard";
import Button from "@/components/ui/Button";
import { Discord, ArrowRight } from "@/components/ui/Icons";

const TONE = (d: RealmEvent["dimension"]) =>
  d === "all" ? "44 82% 62%" : kingdomById[d].palette.accent;

/** Live countdown. Renders nothing at all when no date is announced. */
function Countdown({ iso }: { iso: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(iso).getTime();
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);

  if (left === null) return <span className="label text-fog/50">—</span>;
  if (left <= 0) return <span className="label text-emerald-400">Live now</span>;

  const d = Math.floor(left / 86400000);
  const h = Math.floor((left % 86400000) / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);

  const cells: [number, string][] = [
    [d, "days"],
    [h, "hrs"],
    [m, "min"],
    [s, "sec"],
  ];

  return (
    <div className="flex gap-3">
      {cells.map(([v, l]) => (
        <div key={l} className="text-center">
          <div className="display text-[1.5rem] leading-none tabular-nums text-parchment">
            {String(v).padStart(2, "0")}
          </div>
          <div className="label mt-1 text-[0.5rem] text-fog/50">{l}</div>
        </div>
      ))}
    </div>
  );
}

export function EventCard({ e, index }: { e: RealmEvent; index: number }) {
  const tone = TONE(e.dimension);
  return (
    <TiltCard className="group h-full" strength={4}>
      <article
        className="clip-corner relative flex h-full flex-col overflow-hidden border border-stone/80 bg-obsidian"
        style={{ ["--accent" as string]: `hsl(${tone})` }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: `linear-gradient(155deg, hsl(${tone} / 0.18), transparent 55%)`,
          }}
        />
        <span
          aria-hidden
          className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
          style={{ background: `hsl(${tone})` }}
        />

        <div className="relative flex flex-1 flex-col p-7 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="label text-[0.5625rem]" style={{ color: `hsl(${tone})` }}>
              {e.kicker}
            </span>
            <span className="label text-[0.5625rem] text-fog/40">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="display mt-4 text-[clamp(1.5rem,3vw,2rem)] leading-tight text-parchment">
            {e.title}
          </h3>

          <div className="mt-6 border-y border-white/[0.07] py-4">
            {e.date ? (
              <Countdown iso={e.date} />
            ) : (
              <div>
                <p className="label text-[0.5625rem] text-fog/50">Scheduling</p>
                <p className="mt-2 text-[0.875rem] leading-snug text-parchment/85">
                  {e.cadence ?? "Date to be announced"}
                </p>
              </div>
            )}
          </div>

          <p className="mt-5 text-[0.9375rem] leading-[1.75] text-fog">{e.summary}</p>

          <div className="mt-7">
            <p className="label text-[0.5625rem] text-fog/50">What&rsquo;s at stake</p>
            <ul className="mt-3 space-y-2">
              {e.rewards.map((r) => (
                <li key={r} className="flex gap-3 text-[0.8125rem] leading-snug text-parchment/85">
                  <span
                    aria-hidden
                    className="mt-1.5 h-1 w-1 shrink-0 rotate-45"
                    style={{ background: `hsl(${tone})` }}
                  />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-auto border-t border-white/[0.07] pt-5 text-[0.8125rem] leading-relaxed text-fog/80">
            <span className="text-parchment/90">How to enter — </span>
            {e.howToEnter}
          </p>
        </div>
      </article>
    </TiltCard>
  );
}

export default function Events() {
  return (
    <Section id="events" className="py-24 sm:py-32 lg:py-40">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Season I calendar"
          lines={["Everything worth", "showing up for."]}
          lede="Events are declared in Discord with the date and the terms in advance. Nothing here is a mystery box — you know what you are fighting for before you turn up."
        />
        <Reveal subtle delay={0.2} className="shrink-0">
          <Button href="/events" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
            All events
          </Button>
        </Reveal>
      </div>

      <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-4" gap={0.1}>
        {events.map((e, i) => (
          <RevealItem key={e.id} className="[perspective:1200px]">
            <EventCard e={e} index={i} />
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal subtle className="mt-12 flex flex-col items-center gap-4 text-center">
        <p className="max-w-xl text-[0.875rem] leading-relaxed text-fog">
          Dates land in Discord first. That is the only place they are announced.
        </p>
        <Button
          href={site.discord.invite}
          variant="discord"
          icon={<Discord className="h-4 w-4" />}
        >
          Get event announcements
        </Button>
      </Reveal>
    </Section>
  );
}
