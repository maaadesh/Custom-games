import Link from "next/link";
import Atmosphere from "@/components/fx/Atmosphere";
import EmberField from "@/components/fx/EmberField";
import Emblem from "@/components/ui/Emblem";
import Button from "@/components/ui/Button";
import { site } from "@/content/site";
import { Discord } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-32 text-center">
      <Atmosphere theme="end" intensity={0.8} className="absolute inset-0 -z-20" />
      <EmberField variant="void" density={0.6} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-void/50 to-void/70" />

      <div className="relative flex max-w-lg flex-col items-center">
        <Emblem className="h-16 w-16 text-gold" animate />
        <p className="label mt-8 text-gold/70">Error 404</p>
        <h1 className="display mt-5 text-[clamp(2.4rem,9vw,4.6rem)] leading-none text-parchment">
          This gate leads nowhere.
        </h1>
        <p className="mt-6 text-[0.9375rem] leading-relaxed text-fog">
          The Gatewrights map every route in the realm, and this one is not on
          the chart. Head back to the realm, or ask in Discord.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="primary">
            Return to the realm
          </Button>
          <Button
            href={site.discord.invite}
            variant="outline"
            icon={<Discord className="h-4 w-4" />}
          >
            Ask in Discord
          </Button>
        </div>
        <nav aria-label="Popular pages" className="mt-12">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-fog transition-colors hover:text-gold focus-ring"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
