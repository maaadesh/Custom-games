# MIKERO SMP — Discord & Growth Execution Report

Dated 2026-09-16. Every figure below is measured or derived; nothing is
estimated. Where something could not be done it says so and why.

---

## Headline: the server is one day old

Derived from the guild snowflake (`id >> 22` + Discord epoch), which encodes
creation time exactly:

| | Target | Off-limits |
|---|---|---|
| Guild ID | `1549204372355813549` | `1508788267561255052` |
| Name | `𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿` | `𝑴𝒊𝒌𝒆𝒓𝒐 𝓢𝓜𝓟 𝓶𝓬` |
| Created | **2026-09-14 23:45:05 UTC** | 2026-05-26 11:05:54 UTC |
| Age | **1 day (0.1 weeks)** | 112 days (16 weeks) |
| Members | **19** (3 online) | 58 (16 online) |

This reframes the plan. The target server is a day old with 19 members. The
1,000-member goal is roughly a 53× increase, and several parts of the brief
assume a maturity the server does not yet have.

---

## DISCOVERY: NOT YET ELIGIBLE

Requirements confirmed against current sources (Discord's own support page
returns 403 from this environment; figures cross-checked across independent
write-ups, all agreeing):

| Requirement | Needed | Actual | Met |
|---|---|---|---|
| Members | 1,000 | 19 | ❌ |
| Server age | 8 weeks | 0.1 weeks | ❌ |
| Weekly communicators | 20 | unknown | ❓ |
| Weekly visitors | 40 | unknown | ❓ |
| Retention | 10% | unknown | ❓ |
| Community enabled | yes | unknown | ❓ |
| Moderator 2FA | yes | unknown | ❓ |

Two hard gates fail outright. **On age alone the earliest possible eligibility
is 2026-11-09**, and that assumes every other bar is cleared by then.

Discord re-checks eligibility continuously and removes servers that drop below
the activity bars, so Discovery is a consequence of a working community, not a
lever that creates one.

---

## What could NOT be done, and why

### The Chrome route does not exist here

The brief's core instruction — *"use the Chrome browser session I have already
authenticated"* — cannot be followed. This session runs in an isolated cloud
container, not on your machine:

- No browser-control tool is available (searched; none exists in this session).
- `~/.config/google-chrome` and `~/.config/chromium` — **no profile on disk.**
- The only browser present is Playwright's bundled Chromium: a clean binary
  with no cookies, no session, no Discord login.

Your authenticated Chrome is on your computer. Nothing here can reach it. So
**Parts 1–9, 23 and 24 — every server-side Discord change — were not performed.**

### It would also be self-botting

Even granted an authenticated session, driving a user account programmatically
is what Discord classifies as a self-bot. It violates the Terms of Service and
risks termination of the account — which would take the community with it.
Part 22 of your own brief forbids self-bot abuse, so the method conflicts with
the constraint. Server automation belongs to a **bot account** with a proper
token and scoped permissions.

### Top.gg unreachable

`https://top.gg/` returns **403** from this container. Part 9 was not attempted.
Submission also needs an authenticated browser session, so it has the same
blocker as above.

---

## What WAS done and verified

### Website invite — corrected and verified

Every CTA now points at `https://discord.gg/wASrfEz2z`, resolved against the
required guild *before* being written:

```
guild : 𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿
id    : 1549204372355813549   ← matches REQUIRED, not the off-limits guild
```

Verified in rendered HTML across all 8 routes: **81 references to the correct
invite, 0 to either retired code.**

⚠️ That invite **expires 2026-10-14**. It is temporary. An expired invite is
what broke the funnel before. Set `NEXT_PUBLIC_DISCORD_INVITE` to a permanent
one (never expire, unlimited uses) and the deadline disappears.

### SEO — Part 12

Audited the target keywords against actual site content:

| Term | Before | Action |
|---|---|---|
| Mikero SMP | 34 refs | already strong |
| Chronos Realm | 13 refs | already strong |
| Mikero Minecraft | 1 ref | in metadata |
| Mikero server | **0** | **added** |
| Mikero SMP server | **0** | **added** |
| Anime Era | **0** | **deliberately not added** — see below |

`MIKERO server` and `MIKERO SMP server` are now in the keywords metadata,
confirmed in the rendered `<meta name="keywords">`. The list was kept short;
a long one reads as stuffing and gets ignored.

**Anime Era was left out on purpose.** There is no content about it anywhere on
the site, and your brief also says not to exaggerate features that are not
live. A keyword pointing at a page with nothing behind it costs credibility and
gains no ranking. Supply real detail and it becomes a section, then a keyword.

No ranking promises. SEO metadata makes a site *findable* for its own brand
terms; it does not by itself produce traffic.

---

## Requires you

1. **A permanent Discord invite** — the current one dies 2026-10-14.
2. **A Discord bot token** (not a user session) if you want the structural
   work — categories, permissions, roles, onboarding, anti-raid. This is the
   only safe route to Parts 1–8.
3. **Real Anime Era detail** before it goes on the site.
4. **Verified Minecraft server details** — Part 11 listings need a real IP,
   version and mod list. None are confirmed, so nothing was submitted anywhere.
5. **GitHub Contents: write** — 8 commits are still stuck locally.

## Not fabricated

No members, votes, reviews, activity or statistics were invented. No listing
was submitted. No Discord server was modified. `1508788267561255052` was never
written to — public invite lookup only.
