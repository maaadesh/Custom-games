"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/content/site";
import Emblem from "@/components/ui/Emblem";
import Button from "@/components/ui/Button";
import { Discord, Menu, Close, YouTube } from "@/components/ui/Icons";
import ServerPill from "@/components/chrome/ServerPill";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  // Close the sheet when the route changes. Adjusting state during render is
  // React's recommended alternative to an effect that only mirrors a prop.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  // Lock the body while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Hash links point at sections of the home page — they never own the
  // "current page" state, otherwise several items light up at once.
  const isActive = (href: string) =>
    href.startsWith("/#") ? false : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-void"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-all duration-500",
          solid
            ? "border-b border-white/[0.07] bg-void/80 backdrop-blur-xl supports-[backdrop-filter]:bg-void/65"
            : "border-b border-transparent bg-gradient-to-b from-void/70 to-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 lg:px-12",
            solid ? "h-16" : "h-20 sm:h-24",
          )}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 focus-ring"
            aria-label={`${site.brand} — home`}
          >
            <Emblem
              className={cn(
                "text-gold transition-all duration-500",
                solid ? "h-8 w-8" : "h-9 w-9 sm:h-11 sm:w-11",
              )}
              animate
            />
            <span className="flex flex-col leading-none">
              <span className="display text-[0.95rem] tracking-[0.18em] text-parchment transition-colors group-hover:text-gold-bright sm:text-[1.05rem]">
                MIKERO
              </span>
              <span className="label mt-1 text-[0.5625rem] tracking-[0.42em] text-gold/70">
                SMP
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group relative py-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-colors focus-ring",
                    // A touch device wide enough for the desktop bar (iPad in
                    // landscape) still needs a 44px target. Grow the hit area
                    // with a pseudo-element so the underline stays put.
                    "pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-top-[7px] pointer-coarse:after:-bottom-[7px] pointer-coarse:after:content-['']",
                    isActive(item.href) ? "text-gold" : "text-fog hover:text-parchment",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive(item.href) ? "w-full" : "w-0 group-hover:w-full",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ServerPill compact className="hidden md:flex" />
            <Button
              href={site.discord.invite}
              variant="primary"
              className="hidden sm:inline-flex"
              icon={<Discord className="h-3.5 w-3.5" />}
              magnetic={false}
            >
              Join Discord
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="clip-corner-sm border border-stone bg-white/[0.03] p-3 text-parchment transition-colors hover:border-gold/50 hover:text-gold focus-ring lg:hidden"
            >
              {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ---- mobile sheet: an intentional layout, not a squeezed desktop nav ---- */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[59] lg:hidden"
          >
            <div className="absolute inset-0 bg-void/96 backdrop-blur-2xl" />
            <div
              aria-hidden
              data-motion-decorative
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(120% 60% at 50% 0%, rgba(227,192,118,0.12), transparent 60%)",
              }}
            />
            <motion.ul
              className="relative flex h-full flex-col justify-center gap-1 px-7 pb-28 pt-24"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } } }}
            >
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
                  }}
                  className="overflow-hidden border-b border-white/[0.06]"
                >
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between py-5 focus-ring"
                  >
                    <span className="display text-[2.1rem] leading-none text-parchment">
                      {item.label}
                    </span>
                    <span className="label text-gold/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.li>
              ))}

              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
                }}
                className="mt-9 flex flex-col gap-3"
              >
                <Button
                  href={site.discord.invite}
                  variant="discord"
                  size="lg"
                  className="w-full"
                  icon={<Discord className="h-4 w-4" />}
                  magnetic={false}
                >
                  Join the Discord
                </Button>
                <Button
                  href={site.youtube.url}
                  variant="outline"
                  size="lg"
                  className="w-full"
                  icon={<YouTube className="h-4 w-4" />}
                  magnetic={false}
                >
                  Watch MIKERO
                </Button>
                <div className="mt-4 flex justify-center">
                  <ServerPill />
                </div>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
