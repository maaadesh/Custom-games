import { NextResponse } from "next/server";
import { applyFields, advertiseFields, creatorFields } from "@/content/forms";
import { validateAll, clean, type FieldSpec } from "@/lib/validate";
import { rateLimit, clientKey } from "@/lib/rate-limit";
import { relayToDiscord } from "@/lib/relay";

/**
 * One endpoint for every public form.
 *
 * - validates server-side against the same specs the UI renders from
 * - rate limits per client
 * - relays to a Discord webhook held only in server env
 * - refuses to report success when there is nowhere for the submission to go
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type FormKind = "apply" | "advertise" | "creator";

const FORMS: Record<
  FormKind,
  { fields: readonly FieldSpec[]; title: string; env: string; colour: number }
> = {
  apply: {
    fields: applyFields,
    title: "New SMP application",
    env: "DISCORD_WEBHOOK_APPLICATIONS",
    colour: 0xe3c076,
  },
  advertise: {
    fields: advertiseFields,
    title: "New advertiser enquiry",
    env: "DISCORD_WEBHOOK_ADVERTISERS",
    colour: 0x4fbd84,
  },
  creator: {
    fields: creatorFields,
    title: "New creator application",
    env: "DISCORD_WEBHOOK_CREATORS",
    colour: 0xa970f5,
  },
};

const webhookFor = (kind: FormKind) =>
  process.env[FORMS[kind].env] ?? process.env.DISCORD_WEBHOOK_URL;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  const kind = String(body.form ?? "") as FormKind;
  const form = FORMS[kind];
  if (!form) {
    return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  }

  // Honeypot: a real person never fills a field they cannot see.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true, relayed: false });
  }

  const limit = rateLimit(clientKey(request.headers, kind), 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many submissions. Try again in ${Math.ceil(limit.retryAfter / 60)} minute(s), or just post in Discord.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const errors = validateAll(form.fields, body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const result = await relayToDiscord({
    webhook: webhookFor(kind),
    title: form.title,
    colour: form.colour,
    fields: form.fields.map((f) => ({
      name: f.label,
      value: clean(body[f.name], 900),
    })),
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.reason === "unconfigured"
            ? "This form isn't connected yet — post in the Discord instead and you'll get the same answer."
            : "We couldn't deliver that. Please post in the Discord instead.",
        fallback: true,
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, relayed: true });
}
