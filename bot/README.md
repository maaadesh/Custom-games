# MIKERO SMP bot

Discord bot for guild `1549204372355813549`. Bot token only.

**This bot never automates a user account.** No user tokens, no browser-cookie
automation, no driving a logged-in session. That is a self-bot: it breaches
Discord's Terms of Service and risks losing the account the community depends
on. Server automation belongs to a bot account, which is what this is.

---

## The guild guard

Two servers have near-identical names:

| | ID | Name |
|---|---|---|
| **Authorised** | `1549204372355813549` | `𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿` |
| **Forbidden** | `1508788267561255052` | `𝑴𝒊𝒌𝒆𝒓𝒐 𝓢𝓜𝓟 𝓶𝓬` |

Both transliterate to roughly "Mikero SMP", so **a name check cannot tell them
apart.** IDs can, and they are immutable. `src/guard.js` treats the ID as the
only identity check; the name is a cross-check that logs a warning and
authorises nothing.

Consequences, all covered by tests in `test/guard.test.js` (14 cases):

- Every write routes through `assertGuild()`, which **throws** rather than
  returning a boolean a caller could forget to read.
- The forbidden ID produces its own loud error, distinct from a generic
  mismatch — if it ever fires, something upstream picked the wrong server.
- A guild that renames itself to the expected name is still rejected on ID.
- Near-miss IDs (transposed digit, truncated, zero-width space) are rejected.
- Snowflakes passed as JavaScript numbers are refused rather than silently
  mangled — they exceed `Number.MAX_SAFE_INTEGER`.
- On startup the bot **leaves any guild that is not the authorised one.**

```
npm test     # 14/14
```

## Setup

1. https://discord.com/developers/applications → New Application → Bot →
   Reset Token.
2. Enable the **Server Members Intent** (privileged). Needed only for the join
   welcome.
3. `cp .env.example .env` and fill in `DISCORD_BOT_TOKEN` and
   `DISCORD_CLIENT_ID`. Never commit `.env`.
4. `npm install`
5. `npm run register` — registers slash commands to the authorised guild only.
6. `npm start`

Add the bot with the URL printed by `inviteUrl()` in `src/config.js`. It
requests granular permissions and **not** Administrator:

| Permission | Why |
|---|---|
| `VIEW_CHANNEL` | read the channels it posts in |
| `SEND_MESSAGES` | welcome, announcements, replies |
| `EMBED_LINKS` | rich announcement embeds |
| `READ_MESSAGE_HISTORY` | context for replies |
| `MANAGE_ROLES` | interest roles from onboarding |
| `MANAGE_CHANNELS` | `/mikero setup` structural work |

Bitfield `268520464`. Drop a feature, drop its permission.

Set `DRY_RUN=1` to log every write instead of performing it. Run it that way
first.

## Commands

| Command | Access | Does |
|---|---|---|
| `/mikero status` | everyone | Member count, server age, real Minecraft status |
| `/mikero server` | everyone | How to join |
| `/mikero faq` | everyone | Common questions |
| `/mikero growth` | everyone | Measured numbers and distance to Discovery |
| `/mikero verify` | everyone | Confirms which guild the bot is bound to |
| `/mikero channels` | everyone | Current channel layout |
| `/mikero announce` | Manage Server | Post an announcement |

Staff gating is by Discord permission flag (`ManageGuild`), not role name —
names drift, flags don't.

## What it will not do

- **Invent data.** `/mikero status` reports Minecraft status only if the
  website's API actually answers; otherwise it says status is unavailable. It
  never guesses "online".
- **Publish an unverified IP.** `/mikero server` points at the website rather
  than hardcoding an address that may not answer.
- **Turn user text into pings.** Announcements send with
  `allowedMentions: { parse: [] }`.
- **Welcome bots.** Join greetings check Discord's own bot flag.

## Verifying a new invite

An invite code alone does not tell you which server it opens. Before putting
one anywhere:

```sh
curl "https://discord.com/api/v10/invites/<code>?with_counts=true"
```

Confirm `guild.id` is `1549204372355813549`. The current public invite,
`https://discord.gg/wASrfEz2z`, **expires 2026-10-14** — replace it with a
permanent one (never expire, unlimited uses).
