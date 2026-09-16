# MIKERO SMP — Discord Audit

Everything below is measured or quoted. Unverified values say so rather than
being guessed at.

---

## Server identity — verified

| | Guild ID | Verified name | Status |
|---|---|---|---|
| **Target** | `1549204372355813549` | `𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿` ("Mikero SMP") | authorised |
| **Off-limits** | `1508788267561255052` | `𝑴𝒊𝒌𝒆𝒓𝒐 𝓢𝓜𝓟 𝓶𝓬` ("Mikero SMP mc") | must not be touched |

Both names transliterate to near-identical ASCII, so **the name is not a safe
check — the ID is.** Resolve every new invite code before shipping it:

```
curl "https://discord.com/api/v10/invites/<code>?with_counts=true"
```

The target's own widget is disabled (`Widget Disabled`, code 50004), so its
name can only be read through an invite or an authenticated session.

---

## Website link — RESOLVED

`src/content/site.ts` now ships `https://discord.gg/wASrfEz2z`, verified
against the required guild before it was written:

```
discord.gg/wASrfEz2z
  guild  : 𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿
  id     : 1549204372355813549   ← matches REQUIRED
  members: 19 (3 online)
  lands  : #general
```

Verified in the rendered HTML of all 8 routes: 81 references to the new
invite, 0 to either retired code, and no other invite code present.

### ⚠️ This invite expires 2026-10-14

It is a temporary invite, not a permanent one. The link it replaced had
already expired — that is precisely what took the funnel down, and shipping
another dated code repeats the same failure on a timer.

Fix without a code change: set `NEXT_PUBLIC_DISCORD_INVITE` to a permanent
invite (Server Settings → Invites → never expire, unlimited uses). The env var
overrides the committed fallback everywhere.

Until that is done, the same expiry applies to anywhere else this code is
published — listings, onboarding, promotional material.

---

## Finding — the previous "verified" invite pointed at the off-limits server

An earlier brief named `https://discord.gg/qhxVY2DY2K` as verified and
instructed that it be published on the website. It resolves to guild
`1508788267561255052` — the server that must not be touched. It was never
published. Recorded so the mistake is not repeated; **this code must not be
used.**

---

## Capability ceiling

No Discord account is connected (`connections: []`), so current server
modification capability is **zero**.

Once connected, the integration exposes ten actions:

**Available** — send channel message, send direct message, create forum post,
send forum message, rename channel, add role to user, remove role from user,
find channel by exact name, find user by username, raw API request.

**Not available** — creating channels, creating categories, permissions and
overwrites, creating or configuring roles, channel topics, onboarding,
verification levels, anti-raid, bot management, server settings, member or
channel enumeration.

| Phase | Feasible? |
|---|---|
| 1 — full audit | 🔵 No enumeration; only exact-name lookup |
| 3 — server structure | 🔵 Cannot create channels or categories |
| 5–8 — welcome, rules, join, FAQ | 🟢 Postable as messages |
| 14–16 — roles, permissions, staff security | 🔵 Can only assign existing roles |
| 18 — anti-raid | 🔵 Not exposed |
| 27, 42 — website links | ✅ Done and verified |
| 33 — channel topics | 🔵 Not exposed |
| 35 — onboarding | 🔵 Not exposed |
| 39 — growth analytics | 🟡 Member count only, via invite lookup |

Phases 3, 15, 16, 18 and 35 hold most of the structural value and none are
reachable through this integration. A Discord bot token with appropriate
permissions would lift nearly all of these limits.

---

## Baseline

19 members, 3 online, measured 2026-09-16 via the invite API. This is the real
starting point for the 1,000-member goal.

## Blocked on

1. A **permanent** invite, to retire the 2026-10-14 expiry.
2. An authenticated Discord connection, before any server action.

## Confirmed untouched

`1508788267561255052` — public invite lookup only, no writes of any kind.
