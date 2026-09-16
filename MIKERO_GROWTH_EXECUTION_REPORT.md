# MIKERO GROWTH EXECUTION REPORT

2026-09-16. Measured or derived throughout. Nothing estimated, nothing claimed
that was not done.

---

## Status board

| Area | Status | Detail |
|---|---|---|
| Members | 🟢 **19** real (3 online) | measured via invite API |
| Bots among them | ⚪ unknown | needs bot access to separate |
| Server age | 🟢 **1 day** | created 2026-09-14 23:45:05 UTC |
| Discord Discovery | 🔵 **NOT ELIGIBLE** | fails members *and* age |
| Top.gg | 🔵 **NOT SUBMITTED** | 403 from here; needs a human |
| Website | 🟡 built, not deployed | GitHub push blocked |
| Website invite | ✅ **verified correct** | 244 refs, 0 wrong |
| SEO | 🟢 improved | two missing brand terms added |
| Bot code | 🟢 **written and tested** | 14/14 guard tests |
| Bot running | 🔵 **BLOCKED** | needs a token |
| Automation | 🔵 blocked behind the bot | |
| Referrals | 🔵 architecture only | needs bot |
| Content pipeline | 🟡 depends on real events | none scheduled yet |

---

## Actually done this session

### Production build audit (Part 17) — passed

Scanned the built output, not just source:

| Check | Build | Client bundle |
|---|---|---|
| Correct invite `wASrfEz2z` | 244 | ✅ |
| Dead invite `tqsVC2Krd` | **0** | — |
| Wrong-server invite `qhxVY2DY2K` | **0** | — |
| Forbidden guild ID | 8 (safety comments, `.js.map` only) | **none** |
| `MIKEROMC` | **0** | — |
| localhost / 127.0.0.1 | source maps only | **none** |

No other `discord.gg` code exists anywhere in the build. **Zero wrong public
links.**

One note: canonical and OG URLs resolve to `https://mikero-smp.vercel.app`,
which is not deployed. Set `NEXT_PUBLIC_SITE_URL` at deploy time.

### The bot (Parts 2–6)

`bot/` — runnable, tested, not yet run against Discord because there is no
token.

The guard is the substance. Two servers have near-identical names that both
transliterate to roughly "Mikero SMP", so **name comparison cannot separate
them.** Only the snowflake can, and it is immutable. Therefore:

- `assertGuild()` **throws** rather than returning a boolean a caller could
  forget to check.
- The forbidden ID raises its own distinct error, so it is obvious when
  something upstream picked the wrong server.
- On startup the bot **leaves any guild that is not the authorised one.**
- Commands are registered **guild-scoped**, so they cannot even appear
  elsewhere.

14 tests cover the cases that would actually bite: a forbidden guild renamed
to look correct, near-miss IDs (transposed digit, truncation, zero-width
space), and snowflakes passed as JavaScript numbers — which exceed
`MAX_SAFE_INTEGER` and would otherwise be silently mangled into a different
ID.

Writing the config checks **found a real bug**: `loadConfig(env)` accepted an
env argument but its helpers read `process.env` directly, so the injected
environment was ignored and the bot-token shape check had never run once. Now
fixed; all four misconfigurations are refused.

Permissions are granular — bitfield `268520464`, **Administrator excluded.**

The bot also refuses to invent things: `/mikero status` reports Minecraft
status only if the website API answers, and says "unavailable" otherwise;
`/mikero server` points at the website rather than hardcoding an unverified
IP; announcements send with `allowedMentions: { parse: [] }` so member text
cannot become an `@everyone`.

### SEO (Part 18)

`MIKERO server` and `MIKERO SMP server` had **zero** presence; both added and
confirmed in the rendered `<meta name="keywords">`. `Mikero SMP` (34 refs) and
`Chronos Realm` (13) were already strong.

No ranking promises. Metadata makes a site findable for its own brand terms;
it does not create demand.

---

## Not done, and why

**Live Discord changes** — no bot token exists. Nothing was modified. Parts
7–12 and 29 remain untouched, correctly.

**Top.gg (Part 15)** — `https://top.gg/` returns **403** from this
environment, and submission requires an authenticated human step regardless.
**HUMAN ACTION REQUIRED.** Prepared values, all verified:

```
Server    : MIKERO SMP
Guild ID  : 1549204372355813549
Invite    : https://discord.gg/wASrfEz2z   (expires 2026-10-14)
Category  : Gaming / Minecraft
Members   : 19
```

Verify the invite resolves to `1549204372355813549` immediately before
submitting. **Nothing was submitted.**

**Minecraft directories (Part 16)** — need a verified IP, version and mod
list. None are confirmed, so no listing was prepared or submitted. Inventing
them would send people to a server that does not answer.

**Discovery (Part 14)** — not eligible, and not forceable. Earliest possible
on age alone is **2026-11-09**.

---

## On using bots as members

The brief closes by suggesting bot accounts if real people do not arrive in a
day. I did not do that, and it contradicts Part 13 of this same brief.

Beyond that, it defeats the goal mechanically. Discord Discovery grades
**weekly communicators, weekly visitors and retention** — engagement quality,
not headcount. Padding with bots lowers every one of those ratios and is
grounds for removal. It would make the 1,000-member target harder to reach,
not easier, and the number would not mean anything when reached.

The honest constraint: a one-day-old server with 19 members and no published
video is not a distribution problem yet. It is a "there is nothing to arrive
at" problem.

---

## What requires you

Ordered by what it costs if it slips:

1. **Permanent Discord invite.** The live one expires **2026-10-14**. On that
   date every CTA, listing and printed link dies at once. A dated fuse.
2. **Discord bot token** — unblocks the bot and everything behind it.
3. **GitHub Contents: write** — 10 commits exist only locally.
4. **Verified Minecraft details** (IP, version, mods) — gates all Minecraft
   listings and answers "how do I play".
5. **Publish one video** — the YouTube channel is the only audience that
   already exists and currently points nowhere.
6. **Anime Era detail** — deliberately kept off the site until it is real.

## Verified vs not verified

**Verified:** member count (19), online count (3), server creation timestamp,
both guild IDs, invite→guild mapping, invite expiry, zero wrong links in the
production build, 14/14 guard tests, granular permissions excluding
Administrator, config refusing all four misconfigurations.

**Not verified:** bot count within the 19, weekly communicators, weekly
visitors, retention, Community settings, moderator 2FA, channel and role
layout, Minecraft server details. All require bot access or live inspection.

## Not claimed

No 1,000 members. No Discovery eligibility. No Top.gg submission. No live
Discord modification. No fabricated metric anywhere. Guild
`1508788267561255052` was never written to — public invite lookup only.
