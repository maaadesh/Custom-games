import { NextResponse } from "next/server";
import { site } from "@/content/site";

/**
 * Live Minecraft server status.
 *
 * The site never asserts the server is online — it asks, and reports whatever
 * comes back, including "offline". Cached briefly so a traffic spike does not
 * hammer the upstream service.
 */

export const revalidate = 60;

interface StatusPayload {
  online: boolean;
  players: { online: number; max: number } | null;
  version: string | null;
  address: string;
  checkedAt: string;
  /** Set when we could not reach the status service at all. */
  unknown?: boolean;
}

const UPSTREAM = (addr: string) =>
  `https://api.mcsrvstat.us/3/${encodeURIComponent(addr)}`;

export async function GET() {
  const address = site.server.address;
  const fallback: StatusPayload = {
    online: false,
    players: null,
    version: null,
    address,
    checkedAt: new Date().toISOString(),
    unknown: true,
  };

  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 4500);

    const res = await fetch(UPSTREAM(address), {
      signal: ac.signal,
      headers: { "User-Agent": "mikero-smp-site/1.0 (+status widget)" },
      next: { revalidate: 60 },
    });
    clearTimeout(timer);

    if (!res.ok) return NextResponse.json(fallback, { status: 200 });

    const data = (await res.json()) as {
      online?: boolean;
      players?: { online?: number; max?: number };
      version?: string;
    };

    const payload: StatusPayload = {
      online: Boolean(data.online),
      players: data.online
        ? {
            online: Number(data.players?.online ?? 0),
            max: Number(data.players?.max ?? 0),
          }
        : null,
      version: data.version ?? null,
      address,
      checkedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch {
    return NextResponse.json(fallback, { status: 200 });
  }
}
