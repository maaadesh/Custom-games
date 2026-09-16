"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Copy, Check } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type Status =
  | { state: "checking" }
  | { state: "online"; players: number; max: number }
  | { state: "offline" }
  | { state: "unknown" };

/**
 * Live server state + one-tap copy of the address.
 *
 * Shows exactly what the server reports. If the status service cannot be
 * reached it says so rather than guessing.
 */
export default function ServerPill({
  className,
  compact = false,
}: {
  className?: string;
  /** Header variant: status is carried by the dot, the address leads. */
  compact?: boolean;
}) {
  const [status, setStatus] = useState<Status>({ state: "checking" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch("/api/server-status");
        const d = await r.json();
        if (!alive) return;
        if (d.unknown) setStatus({ state: "unknown" });
        else if (d.online)
          setStatus({
            state: "online",
            players: d.players?.online ?? 0,
            max: d.players?.max ?? 0,
          });
        else setStatus({ state: "offline" });
      } catch {
        if (alive) setStatus({ state: "unknown" });
      }
    };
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
      /* clipboard blocked — the address is visible on the page anyway */
    }
  };

  const dot =
    status.state === "online"
      ? "bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]"
      : status.state === "offline"
        ? "bg-red-400/90 shadow-[0_0_8px_1px_rgba(248,113,113,0.5)]"
        : "bg-fog/60";

  const text =
    status.state === "online"
      ? `${status.players} online`
      : status.state === "offline"
        ? "Server offline"
        : status.state === "checking"
          ? "Checking…"
          : "Status unavailable";

  return (
    <button
      type="button"
      onClick={copy}
      title={`Copy server address — ${site.server.address}`}
      aria-label={`Server ${text}. Copy address ${site.server.address}`}
      className={cn(
        "clip-corner-sm group inline-flex items-center gap-2.5 border border-stone bg-white/[0.03] px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-fog transition-colors hover:border-gold/50 hover:text-parchment pointer-coarse:min-h-11 focus-ring",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
          dot,
          status.state === "online" && "animate-[pulse-node_2.4s_ease-in-out_infinite]",
        )}
      />
      {compact ? (
        <span className="whitespace-nowrap normal-case tracking-[0.1em] group-hover:text-gold">
          {site.server.address}
        </span>
      ) : (
        <>
          <span className="whitespace-nowrap">{text}</span>
          <span aria-hidden className="h-3 w-px bg-stone" />
          <span className="hidden whitespace-nowrap text-fog/70 group-hover:text-gold sm:inline">
            {site.server.host}
          </span>
        </>
      )}
      {copied ? (
        <Check className="h-3 w-3 shrink-0 text-emerald-400" />
      ) : (
        <Copy className="h-3 w-3 shrink-0 opacity-60 group-hover:opacity-100" />
      )}
    </button>
  );
}
