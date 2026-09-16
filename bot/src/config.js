/**
 * Configuration and startup checks.
 *
 * The bot refuses to start rather than running half-configured. A bot that
 * boots without knowing where it may post is a bot that eventually posts
 * somewhere it shouldn't.
 */

import { ALLOWED_GUILD_ID } from "./guard.js";

/** Reads a required env var, or explains precisely what is missing. */
function required(env, name, hint) {
  const value = env[name];
  if (!value || !value.trim()) {
    throw new Error(
      `Missing ${name}. ${hint}\n` +
        `Set it in the environment (or a .env file loaded by your process ` +
        `manager). Never commit it.`,
    );
  }
  return value.trim();
}

/**
 * A Discord bot token, sanity-checked.
 *
 * This does not validate the token cryptographically — only Discord can — but
 * it catches the two mistakes that actually happen: pasting a user token, and
 * pasting a client secret.
 */
function readToken(env) {
  const token = required(
    env,
    "DISCORD_BOT_TOKEN",
    "Create a bot at https://discord.com/developers/applications → Bot → Reset Token.",
  );

  // Bot tokens are three dot-separated segments. A user token looks similar,
  // which is exactly why this check cannot be a security control — it is a
  // typo-catcher. Using a user token is a ToS violation regardless.
  if (token.split(".").length !== 3) {
    throw new Error(
      "DISCORD_BOT_TOKEN does not look like a bot token (expected three " +
        "dot-separated segments). Do not substitute a user token or a client " +
        "secret — automating a user account violates Discord's Terms of " +
        "Service and risks losing the account.",
    );
  }

  return token;
}

export function loadConfig(env = process.env) {
  const guildId = (env.DISCORD_GUILD_ID ?? ALLOWED_GUILD_ID).trim();

  // Belt and braces: if someone points the env var at another server, fail at
  // boot rather than discovering it at the first write.
  if (guildId !== ALLOWED_GUILD_ID) {
    throw new Error(
      `DISCORD_GUILD_ID is ${guildId}, but this bot is built for ` +
        `${ALLOWED_GUILD_ID} only. Refusing to start. If you genuinely mean ` +
        `to target another server, change ALLOWED_GUILD_ID in src/guard.js ` +
        `deliberately — and update its tests.`,
    );
  }

  return {
    token: readToken(env),
    clientId: required(
      env,
      "DISCORD_CLIENT_ID",
      "Found on the application's General Information page.",
    ),
    guildId,
    /** Optional: where the join message goes. Discovered by name if unset. */
    welcomeChannel: env.DISCORD_WELCOME_CHANNEL?.trim() || null,
    /** Public invite, used in copy. Verify before changing — see README. */
    invite: env.PUBLIC_DISCORD_INVITE?.trim() || "https://discord.gg/wASrfEz2z",
    website: env.PUBLIC_SITE_URL?.trim() || null,
    dryRun: /^(1|true|yes)$/i.test(env.DRY_RUN ?? ""),
  };
}

/**
 * The permissions this bot actually needs, as an integer for the invite URL.
 *
 * Deliberately not Administrator. Each entry is here because a specific
 * command needs it; if a feature is dropped, drop its permission too.
 */
export const REQUIRED_PERMISSIONS = {
  VIEW_CHANNEL: 1n << 10n, //  read channels it posts in
  SEND_MESSAGES: 1n << 11n, //  announcements, welcome, replies
  EMBED_LINKS: 1n << 14n, //  rich announcement embeds
  READ_MESSAGE_HISTORY: 1n << 16n, //  context for replies
  MANAGE_ROLES: 1n << 28n, //  interest roles from onboarding
  MANAGE_CHANNELS: 1n << 4n, //  /mikero setup, structural work
};

export function permissionsBitfield() {
  return Object.values(REQUIRED_PERMISSIONS).reduce((a, b) => a | b, 0n);
}

/** The exact URL to add this bot to the server, with least privilege. */
export function inviteUrl(clientId) {
  const params = new URLSearchParams({
    client_id: clientId,
    scope: "bot applications.commands",
    permissions: permissionsBitfield().toString(),
    guild_id: ALLOWED_GUILD_ID,
  });
  return `https://discord.com/api/oauth2/authorize?${params}`;
}
