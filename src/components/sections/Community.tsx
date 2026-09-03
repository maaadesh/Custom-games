"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import Button from "@/components/ui/Button";
import EmberField from "@/components/fx/EmberField";
import { Discord, Copy, Check, ArrowRight } from "@/components/ui/Icons";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** What each Discord channel is actually for. Structure, not invented chatter. */
const CHANNELS = [
  {
    name: "announcements",
    text: "Event dates, season chapters and realm-wide decrees. Read-only.",
  },
  {
    name: "applications",
    text: "Where you apply, and where staff reply. Every application gets an answer.",
  },
  {
    name: "throne-trials",
    text: "Declare for a seat. Terms, combatants and results are posted here.",
  },
  {
    name: "war-room",
    text: "Alliances, declarations and the politics that decide the season.",
  },
  {
    name: "builds",
    text: "Post your hold. The best ones end up on camera.",
  },
  {
    name: "referrals",
    text: "Credit whoever brought you in so it counts.",
  },
];

const PILLARS = [
  {
    title: "Everything runs here",
    text: "Applications, event scheduling, war declarations, support and staff decisions all happen in Discord. There is no second place to check.",
  },
  {
    title: "The realm is young",
    text: "Season I is open and no throne has been claimed. Joining now means you are in the founding chapter, not catching up on someone else's.",
  },
  {
    title: "You get an answer",
    text: "Applications are read by a person. You get a decision in Discord, not silence and a form that goes nowhere.",
  },
];

export default function Community() {
  return (
    <Section id="community" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 100%, rgba(88,101,242,0.16), transparent 70%)",
        }}
      />
      <EmberField
        variant="dust"
        density={0.4}
        className="pointer-events-none absolute inset-0 -z-10"
        interactive={false}
      />

      <SectionHeading
        align="center"
        eyebrow="The community"
        lines={["Join the", "MIKERO SMP", "community."]}
        lede="The Discord is the front door, the war room and the record. If you want in on the realm, this is where it starts."
      />

      <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-3" gap={0.1}>
        {PILLARS.map((p) => (
          <RevealItem key={p.title}>
            <div className="clip-corner h-full border border-stone/70 bg-obsidian/70 p-6 backdrop-blur-sm sm:p-7">
              <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.16em] text-gold">
                {p.title}
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-fog">{p.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ---- the channel board + CTA ---- */}
      <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <Reveal>
          <div className="clip-corner relative h-full overflow-hidden border border-stone/80 bg-obsidian">
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-6 py-4">
              <Discord className="h-4 w-4 text-[#5865F2]" />
              <span className="label text-[0.5625rem] text-parchment/80">
                Inside the server
              </span>
            </div>
            <ul className="divide-y divide-white/[0.05]">
              {CHANNELS.map((c, i) => (
                <motion.li
                  key={c.name}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: EASE_OUT_EXPO }}
                  className="group flex flex-col gap-1.5 px-6 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-baseline sm:gap-5"
                >
                  <span className="shrink-0 font-mono text-[0.8125rem] text-gold/85 sm:w-40">
                    <span className="text-gold/50">#</span>
                    {c.name}
                  </span>
                  <span className="text-[0.875rem] leading-relaxed text-fog">{c.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="clip-corner relative flex h-full flex-col justify-between overflow-hidden border border-[#5865F2]/35 bg-gradient-to-b from-[#5865F2]/12 to-obsidian p-7 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#5865F2]/25 blur-3xl"
            />
            <div className="relative">
              <Discord className="h-9 w-9 text-[#8b94ff]" />
              <h3 className="display mt-6 text-[clamp(1.7rem,3.6vw,2.4rem)] leading-tight text-parchment">
                The realm meets in Discord.
              </h3>
              <p className="mt-5 text-[0.9375rem] leading-[1.7] text-fog">
                Verify, read the code, pick a dynasty and open an application. It
                takes a few minutes and it is the only way onto the server.
              </p>
            </div>
            <div className="relative mt-9 flex flex-col gap-3">
              <Button
                href={site.discord.invite}
                variant="discord"
                size="lg"
                className="w-full"
                icon={<Discord className="h-4 w-4" />}
              >
                Join the Discord
              </Button>
              <Button
                href="/apply"
                variant="outline"
                className="w-full"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                See what applying involves
              </Button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ---- live server state, stated honestly ---- */}
      <Reveal subtle className="mt-6">
        <ServerBoard />
      </Reveal>
    </Section>
  );
}

type Status =
  | { state: "checking" }
  | { state: "online"; players: number; max: number; version: string | null }
  | { state: "offline" }
  | { state: "unknown" };

/**
 * Reports whatever the server actually says. When it is offline, it says so
 * and points at Discord — which is more useful than a fake green light.
 */
function ServerBoard() {
  const [status, setStatus] = useState<Status>({ state: "checking" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/server-status")
        .then((r) => r.json())
        .then((d) => {
          if (!alive) return;
          if (d.unknown) setStatus({ state: "unknown" });
          else if (d.online)
            setStatus({
              state: "online",
              players: d.players?.online ?? 0,
              max: d.players?.max ?? 0,
              version: d.version ?? null,
            });
          else setStatus({ state: "offline" });
        })
        .catch(() => alive && setStatus({ state: "unknown" }));
    load();
    const id = setInterval(load, 120_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.server.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* the address is on screen regardless */
    }
  };

  const headline =
    status.state === "online"
      ? `${status.players} player${status.players === 1 ? "" : "s"} in the realm`
      : status.state === "offline"
        ? "The server is offline right now"
        : status.state === "checking"
          ? "Checking the realm…"
          : "Server status unavailable";

  const sub =
    status.state === "online"
      ? `Java Edition ${status.version ?? site.server.version} — connect and you are in.`
      : status.state === "offline"
        ? "Season windows and maintenance are announced in Discord — that is where you will find out when it is back."
        : status.state === "checking"
          ? "Asking the server directly."
          : "We could not reach the status service. Discord will have the current state.";

  return (
    <div className="clip-corner flex flex-col gap-6 border border-stone/80 bg-obsidian/80 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className={
            "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full " +
            (status.state === "online"
              ? "bg-emerald-400 shadow-[0_0_12px_3px_rgba(52,211,153,0.6)]"
              : status.state === "offline"
                ? "bg-red-400 shadow-[0_0_10px_2px_rgba(248,113,113,0.45)]"
                : "bg-fog/50")
          }
        />
        <div>
          <p className="font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-parchment">
            {headline}
          </p>
          <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-fog">{sub}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={copy}
          className="clip-corner-sm group inline-flex items-center gap-3 border border-stone bg-white/[0.03] px-4 py-3 font-mono text-[0.75rem] text-parchment transition-colors hover:border-gold/50 focus-ring"
          aria-label={`Copy server address ${site.server.address}`}
        >
          {site.server.address}
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
          )}
        </button>
      </div>
    </div>
  );
}
