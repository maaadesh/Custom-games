/**
 * Guild guard — the one module that must never be wrong.
 *
 * Two Discord servers have confusingly similar names. Their display names
 * differ only by decoration and a trailing "mc", and both transliterate to
 * roughly "Mikero SMP", so a name comparison cannot tell them apart. Snowflake
 * IDs can, and they are immutable — a server can be renamed at any moment, but
 * its ID is fixed for life.
 *
 * So: the ID is the identity check. The name is, at most, a cross-check whose
 * failure is worth logging and never worth trusting.
 *
 * Every state-changing path routes through assertGuild(). It throws rather
 * than returning false, because a caller that forgets to check a boolean is
 * exactly the bug this file exists to prevent.
 */

/** The only guild this bot may ever write to. */
export const ALLOWED_GUILD_ID = "1549204372355813549";

/**
 * A different server with a near-identical name. Named explicitly so that
 * hitting it produces a loud, specific error instead of a generic mismatch —
 * if this ever fires, something upstream selected the wrong server.
 */
export const FORBIDDEN_GUILD_ID = "1508788267561255052";

/** Expected display name. A cross-check only — never an authorisation. */
export const EXPECTED_GUILD_NAME = "𝙼𝚒𝚔𝚎𝚛𝚘 𝚂𝙼𝙿";

export class GuildGuardError extends Error {
  constructor(message, { actual = null, reason } = {}) {
    super(message);
    this.name = "GuildGuardError";
    this.actual = actual;
    this.reason = reason;
  }
}

/**
 * Normalises whatever a caller passes into a snowflake string, or null.
 *
 * Accepts a Guild, an interaction-ish object carrying guildId, a bare string,
 * or a BigInt/number. Anything else is null, which assertGuild rejects — an
 * unrecognised shape must never fall through as "probably fine".
 */
export function resolveGuildId(input) {
  if (input === null || input === undefined) return null;

  if (typeof input === "string") return input.trim() || null;
  if (typeof input === "bigint") return input.toString();
  // Only integral, finite numbers. Snowflakes exceed Number.MAX_SAFE_INTEGER,
  // so a number here is already suspect, but reject silently-wrong values
  // rather than stringifying something like 1.5e21 into nonsense.
  if (typeof input === "number") {
    return Number.isSafeInteger(input) ? String(input) : null;
  }

  if (typeof input === "object") {
    // discord.js Guild has .id; interactions and most events carry .guildId.
    const candidate = input.guildId ?? input.guild?.id ?? input.id;
    return typeof candidate === "string" ? candidate.trim() || null : null;
  }

  return null;
}

/**
 * Throws unless the target is exactly the allowed guild.
 *
 * @param {unknown} target        Guild, interaction, or snowflake.
 * @param {string}  [operation]   Included in the error, so logs say what was
 *                                being attempted when the guard fired.
 * @returns {string} the verified guild ID, for convenient chaining.
 */
export function assertGuild(target, operation = "operation") {
  const id = resolveGuildId(target);

  if (id === null) {
    throw new GuildGuardError(
      `Refusing ${operation}: no guild could be resolved from the target. ` +
        `Commands must run inside a server, never in a DM.`,
      { actual: null, reason: "unresolved" },
    );
  }

  if (id === FORBIDDEN_GUILD_ID) {
    throw new GuildGuardError(
      `ABORT ${operation}: target is the explicitly forbidden guild ` +
        `${FORBIDDEN_GUILD_ID}. This is a different community with a similar ` +
        `name and must never be modified.`,
      { actual: id, reason: "forbidden" },
    );
  }

  if (id !== ALLOWED_GUILD_ID) {
    throw new GuildGuardError(
      `Refusing ${operation}: guild ${id} is not the authorised guild ` +
        `${ALLOWED_GUILD_ID}.`,
      { actual: id, reason: "mismatch" },
    );
  }

  return id;
}

/** Non-throwing form, for branching (a listener deciding whether to engage). */
export function isAllowedGuild(target) {
  return resolveGuildId(target) === ALLOWED_GUILD_ID;
}

/**
 * Wraps an action so it cannot run against the wrong server.
 *
 * Prefer this over calling assertGuild by hand: the check cannot be forgotten
 * because the action is unreachable without it.
 */
export async function withGuild(target, operation, action) {
  const id = assertGuild(target, operation);
  return action(id);
}

/**
 * Cross-checks the display name and reports a mismatch without blocking.
 *
 * A rename is legitimate and must not take the bot offline, but it is worth
 * surfacing — it can also mean the ID in config points somewhere unexpected.
 */
export function checkGuildName(guild, log = console.warn) {
  const actual = guild?.name;
  if (typeof actual !== "string") return false;
  if (actual === EXPECTED_GUILD_NAME) return true;

  log(
    `[guard] Guild ${resolveGuildId(guild)} is named ${JSON.stringify(actual)}, ` +
      `expected ${JSON.stringify(EXPECTED_GUILD_NAME)}. Proceeding — the ID ` +
      `matched, which is the authoritative check — but confirm this was an ` +
      `intentional rename.`,
  );
  return false;
}
