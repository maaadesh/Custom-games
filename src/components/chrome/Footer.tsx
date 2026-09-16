import Link from "next/link";
import { site } from "@/content/site";
import Emblem from "@/components/ui/Emblem";
import Button from "@/components/ui/Button";
import { Discord, YouTube, External } from "@/components/ui/Icons";
import ServerPill from "@/components/chrome/ServerPill";
import { Rule } from "@/components/ui/Section";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-px border-t border-white/[0.06] bg-obsidian">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-50"
        style={{
          background:
            "radial-gradient(90% 100% at 50% 0%, rgba(227,192,118,0.10), transparent 65%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        {/* final conversion push */}
        <div className="flex flex-col gap-8 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Emblem className="h-12 w-12 text-gold" />
            <h2 className="display mt-6 text-[clamp(1.9rem,4.4vw,3rem)] text-parchment">
              The thrones are
              <br />
              still empty.
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-fog">
              Season I is open. Join the Discord, read the code, and take a seat
              before someone else writes their name on it.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Button
              href={site.discord.invite}
              variant="discord"
              size="lg"
              icon={<Discord className="h-4 w-4" />}
            >
              Join the Discord
            </Button>
            <Button href="/apply" variant="outline" size="lg">
              Apply to the SMP
            </Button>
          </div>
        </div>

        <Rule />

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="display text-[1.05rem] tracking-[0.2em] text-parchment">
              MIKERO SMP
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">
              A cinematic, scripted Minecraft SMP set in the {site.universe}.
              Three dimensions, three dynasties, one contested throne.
            </p>
            <div className="mt-6">
              <ServerPill />
            </div>
            <div className="mt-6 flex gap-2.5">
              <a
                href={site.discord.invite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MIKERO SMP on Discord"
                className="clip-corner-sm border border-stone p-2.5 text-fog transition-colors pointer-coarse:p-3.5 hover:border-[#5865F2]/60 hover:text-[#8b94ff] focus-ring"
              >
                <Discord className="h-4 w-4" />
              </a>
              <a
                href={site.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MIKERO on YouTube"
                className="clip-corner-sm border border-stone p-2.5 text-fog transition-colors pointer-coarse:p-3.5 hover:border-red-500/50 hover:text-red-400 focus-ring"
              >
                <YouTube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {site.footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="label text-gold/70">{col.title}</h3>
              {/* On touch the links carry their own 44px hit area, so the
                  list gap collapses to keep the visual rhythm unchanged. */}
              <ul className="mt-5 space-y-3 pointer-coarse:mt-2 pointer-coarse:space-y-0">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {"external" in l && l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm text-fog transition-colors hover:text-parchment pointer-coarse:min-h-11 focus-ring"
                      >
                        {l.label}
                        <External className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-70" />
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="inline-flex items-center text-sm text-fog transition-colors hover:text-parchment pointer-coarse:min-h-11 focus-ring"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Rule />

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fog/50">
            © {year} {site.brand}
          </p>
          <p className="max-w-lg font-mono text-[0.6875rem] leading-relaxed tracking-[0.06em] text-fog/40">
            {site.legal.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
