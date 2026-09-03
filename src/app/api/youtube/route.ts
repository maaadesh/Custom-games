import { NextResponse } from "next/server";
import { site } from "@/content/site";

/**
 * Latest uploads, read from the channel's public Atom feed.
 *
 * The site does not hardcode a video list and does not invent view counts. If
 * the channel has not published yet, this returns an empty array and the UI
 * says so honestly.
 */

export const revalidate = 1800; // 30 minutes

export interface Video {
  id: string;
  title: string;
  published: string;
  url: string;
  thumbnail: string;
}

const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtube.channelId}`;

function decodeEntities(s: string) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function pick(block: string, tag: string) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decodeEntities(m[1].trim()) : null;
}

export async function GET() {
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 5000);
    const res = await fetch(FEED, {
      signal: ac.signal,
      headers: { "User-Agent": "mikero-smp-site/1.0" },
      next: { revalidate: 1800 },
    });
    clearTimeout(timer);

    if (!res.ok) return NextResponse.json({ videos: [], ok: false });

    const xml = await res.text();
    const entries = xml.split("<entry>").slice(1);

    const videos: Video[] = entries.slice(0, 8).flatMap((block) => {
      const id = pick(block, "yt:videoId");
      const title = pick(block, "title");
      const published = pick(block, "published");
      if (!id || !title) return [];
      return [
        {
          id,
          title,
          published: published ?? "",
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        },
      ];
    });

    return NextResponse.json(
      { videos, ok: true },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
        },
      },
    );
  } catch {
    return NextResponse.json({ videos: [], ok: false });
  }
}
