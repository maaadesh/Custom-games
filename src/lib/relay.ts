import { clean } from "@/lib/validate";

/**
 * Relays a submission to a Discord webhook.
 *
 * The webhook URL never leaves the server and is never sent to the browser.
 * When it is not configured the caller is told to use Discord directly rather
 * than being shown a success message for a submission nobody will read.
 */

export interface RelayField {
  name: string;
  value: string;
}

export async function relayToDiscord({
  webhook,
  title,
  fields,
  colour = 0xe3c076,
}: {
  webhook: string | undefined;
  title: string;
  fields: RelayField[];
  colour?: number;
}): Promise<{ ok: boolean; reason?: "unconfigured" | "upstream" }> {
  if (!webhook) return { ok: false, reason: "unconfigured" };

  const embed = {
    title,
    color: colour,
    timestamp: new Date().toISOString(),
    fields: fields.slice(0, 25).map((f) => ({
      name: clean(f.name, 240) || "—",
      // Discord rejects empty field values outright
      value: (clean(f.value, 1000) || "—").slice(0, 1024),
      inline: f.value.length < 40,
    })),
  };

  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 6000);
    const res = await fetch(webhook, {
      method: "POST",
      signal: ac.signal,
      headers: { "Content-Type": "application/json" },
      // never let submitted text turn into a ping
      body: JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] } }),
    });
    clearTimeout(timer);
    return res.ok ? { ok: true } : { ok: false, reason: "upstream" };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}
