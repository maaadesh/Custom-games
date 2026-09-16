# MIKERO SMP — Discord Audit

Status: **BLOCKED before any server inspection.** Nothing has been modified.

Everything below is either measured or quoted. Where a value could not be
verified it says so rather than guessing.

---

## Server identity

| | Guild ID | Verified name | Status |
|---|---|---|---|
| **Target** | `1549204372355813549` | **not yet verified** | authorised — from the channel URL you supplied |
| **Off-limits** | `1508788267561255052` | `𝑴𝒊𝒌𝒆𝒓𝒐 𝓢𝓜𝓟 𝓶𝓬` | must not be touched — confirmed by you |

The two IDs are distinct, which gives a reliable guard: every state-changing
call must resolve to `1549204372355813549`.

The target's name is still unverified. Its public widget is disabled
(`Widget Disabled`, code 50004), so the name cannot be read without an
authenticated session. Verify it at connection time, before any write.

---

## Finding 1 — the invite in the brief points at the off-limits server

Phases 27 and 42 both name `https://discord.gg/qhxVY2DY2K` as the *verified*
link to publish on the website. Resolved against Discord's public invite API:

```
discord.gg/qhxVY2DY2K
  guild : 𝑴𝒊𝒌𝒆𝒓𝒐 𝓢𝓜𝓟 𝓶𝓬
  id    : 1508788267561255052
  members: 58 (16 online)
```

That is the server the brief forbids touching. Following Phase 42 literally
would have pointed the website's entire Discord funnel at the wrong
community. **The link was not published anywhere.**

## Finding 2 — the invite currently on the website is dead

`src/content/site.ts:56` ships `https://discord.gg/tqsVC2Krd`, which resolves
to:

```
INVALID: Unknown Invite (code 10006)
```

So the site's primary conversion path currently leads nowhere. This is a live
bug, independent of Finding 1. It cannot be fixed until a valid invite for
`1549204372355813549` is supplied — and it must not be fixed with
`qhxVY2DY2K`.

---

## Capability ceiling

No Discord account is connected (`connections: []`), so the current
modification capability is **zero**.

Once connected, the available integration exposes ten actions in total:

**Available** — send channel message, send direct message, create forum post,
send forum message, rename channel, add role to user, remove role from user,
find channel by exact name, find user by username, raw API request.

**Not available** — creating channels, creating categories, permissions and
overwrites, creating or configuring roles, channel topics, onboarding,
verification levels, anti-raid settings, bot management, server settings,
member or channel enumeration.

### What this means per phase

| Phase | Feasible? |
|---|---|
| 1 — full audit | 🔵 No enumeration endpoint; only exact-name channel lookup |
| 3 — server structure | 🔵 Cannot create channels or categories |
| 5–8 — welcome, rules, join, FAQ | 🟢 Postable as messages |
| 14–16 — roles, permissions, staff security | 🔵 Can only assign existing roles to users |
| 18 — anti-raid | 🔵 Not exposed |
| 33 — channel topics | 🔵 Not exposed |
| 35 — onboarding | 🔵 Not exposed |
| 39 — growth analytics | 🟡 Member counts only via invite API, and only where an invite exists |

Phases 3, 15, 16, 18 and 35 carry most of the structural value in the brief
and none of them are reachable through this integration. A Discord bot token
with appropriate permissions would lift nearly all of these limits.

---

## Blocked on

1. A valid, permanent invite for guild `1549204372355813549` — needed to fix
   the dead link on the website, and to verify the server's name.
2. An authenticated Discord connection — needed before any server action.

## Confirmed untouched

`1508788267561255052` — no read beyond the public invite lookup above, and no
write of any kind.
