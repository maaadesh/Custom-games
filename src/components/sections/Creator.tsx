"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import Button from "@/components/ui/Button";
import TiltCard from "@/components/fx/TiltCard";
import { YouTube, Play, Discord, ArrowRight } from "@/components/ui/Icons";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface Video {
  id: string;
  title: string;
  published: string;
  url: string;
  thumbnail: string;
}

export default function Creator() {
  const [videos, setVideos] = useState<Video[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/youtube")
      .then((r) => r.json())
      .then((d) => alive && setVideos(d.videos ?? []))
      .catch(() => alive && setVideos([]));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Section id="creator" className="relative py-24 sm:py-32 lg:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-60"
        style={{
          background:
            "radial-gradient(70% 100% at 50% 0%, rgba(220,38,38,0.10), transparent 70%)",
        }}
      />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="The series"
            lines={["Watch the", "realm burn."]}
            lede={site.youtube.about}
          />

          <Reveal subtle delay={0.2} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href={site.youtube.subscribeUrl}
              variant="primary"
              icon={<YouTube className="h-4 w-4" />}
            >
              Watch on YouTube
            </Button>
            <Button
              href={site.discord.invite}
              variant="outline"
              icon={<Discord className="h-4 w-4" />}
            >
              Join the SMP
            </Button>
          </Reveal>

          <Reveal subtle delay={0.3}>
            <p className="mt-8 max-w-md border-l border-gold/30 pl-5 text-[0.875rem] leading-relaxed text-fog">
              The series and the server are the same world. Episodes follow what
              players actually do on {site.brand} — join the Discord and you can
              end up in one.
            </p>
          </Reveal>
        </div>

        {/* ---- video rail ---- */}
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <Eyebrow>Latest from {site.youtube.handle}</Eyebrow>
            <a
              href={site.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-fog transition-colors hover:text-parchment pointer-coarse:min-h-11 focus-ring"
            >
              Channel
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {videos === null && (
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="clip-corner aspect-video animate-pulse border border-stone/70 bg-ink/60"
                />
              ))}
            </div>
          )}

          {videos !== null && videos.length === 0 && (
            <PremiereCard />
          )}

          {videos !== null && videos.length > 0 && (
            <RevealGroup className="grid gap-4 sm:grid-cols-2" gap={0.09} early>
              {videos.slice(0, 4).map((v) => (
                <RevealItem key={v.id}>
                  <TiltCard className="group h-full" strength={6}>
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clip-corner block h-full overflow-hidden border border-stone/70 bg-obsidian transition-colors duration-500 hover:border-gold/50 focus-ring"
                    >
                      <div className="relative aspect-video overflow-hidden bg-ink">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={v.thumbnail}
                          alt={`Thumbnail for ${v.title}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent" />
                        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-void/60 text-parchment opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:opacity-100">
                          <Play className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="line-clamp-2 text-[0.875rem] font-medium leading-snug text-parchment">
                          {v.title}
                        </p>
                        {v.published && (
                          <p className="label mt-2.5 text-[0.5625rem] text-fog/60">
                            {new Date(v.published).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        )}
                      </div>
                    </a>
                  </TiltCard>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </div>
      </div>
    </Section>
  );
}

/**
 * Shown when the channel has not published episodes yet.
 * Honest by design — no fake thumbnails, no invented episode list.
 */
function PremiereCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
      className="clip-corner relative overflow-hidden border border-stone/70 bg-obsidian"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(90% 90% at 80% 0%, rgba(227,192,118,0.14), transparent 65%)",
        }}
      />
      <div className="relative flex flex-col items-start gap-6 p-8 sm:p-10">
        <span className="clip-corner-sm border border-red-500/40 bg-red-500/10 px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-red-300">
          Season I — not yet aired
        </span>
        <h3 className="display text-[clamp(1.7rem,4vw,2.6rem)] leading-tight text-parchment">
          Episode one hasn&rsquo;t dropped yet.
        </h3>
        <p className="max-w-lg text-[0.9375rem] leading-[1.75] text-fog">
          The channel is live and the world is built, but the first episode of the
          series is still to come. Subscribe now and you&rsquo;ll be there for it —
          and if you join the SMP before it airs, you might be in it.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href={site.youtube.subscribeUrl}
            variant="primary"
            icon={<YouTube className="h-4 w-4" />}
          >
            Subscribe on YouTube
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
