/**
 * The join experience.
 *
 * A new member should understand what MIKERO is, how to play, and where to
 * talk — within about thirty seconds. That means one short message, not a
 * wall of rules.
 *
 * Channels are discovered at runtime by name. Hardcoding IDs would break the
 * moment a channel is recreated, and there is nothing to hardcode yet.
 */

import { ChannelType } from "discord.js";
import { assertGuild } from "./guard.js";

/** Channel names we look for, best first. Missing ones are simply skipped. */
const WANTED = {
  welcome: ["welcome", "general", "chat"],
  join: ["how-to-join", "join", "get-started", "start-here"],
  rules: ["rules", "rules-and-info"],
  events: ["events", "announcements"],
};

/**
 * Finds the first existing text channel matching a preference list.
 * Returns null rather than guessing when nothing matches.
 */
export function findChannel(guild, names) {
  for (const name of names) {
    const hit = guild.channels.cache.find(
      (c) =>
        c.type === ChannelType.GuildText &&
        c.name.toLowerCase() === name.toLowerCase(),
    );
    if (hit) return hit;
  }
  return null;
}

/** `#name` as a clickable mention, or a plain fallback if absent. */
function ref(channel, fallback) {
  return channel ? `<#${channel.id}>` : fallback;
}

/**
 * Builds the welcome messages for a joining member.
 *
 * Returns null when there is nowhere sensible to post, rather than dumping
 * the greeting into whatever channel happens to be first.
 */
export async function buildWelcome(member, config) {
  assertGuild(member.guild, "welcome message");

  const guild = member.guild;
  const channel = config.welcomeChannel
    ? guild.channels.cache.get(config.welcomeChannel) ?? null
    : findChannel(guild, WANTED.welcome);

  const join = findChannel(guild, WANTED.join);
  const rules = findChannel(guild, WANTED.rules);
  const events = findChannel(guild, WANTED.events);

  // Only mention what exists. Pointing a new member at a channel they cannot
  // see is worse than not mentioning it.
  const pointers = [
    join && `**How to play** → ${ref(join)}`,
    rules && `**The ground rules** → ${ref(rules)}`,
    events && `**What's happening** → ${ref(events)}`,
  ].filter(Boolean);

  const site = config.website ? `\n\n${config.website}` : "";

  const dm =
    `You're in — welcome to **MIKERO SMP**.\n\n` +
    `We're a Minecraft survival community in our first days, building toward ` +
    `something much bigger. Which means you're early enough that what you ` +
    `build actually shapes what this becomes.\n\n` +
    (pointers.length ? pointers.join("\n") + "\n\n" : "") +
    `Say hello when you're ready. Someone will answer.${site}`;

  const publicGreeting =
    `${member} just joined **MIKERO SMP** — welcome.\n` +
    (pointers.length
      ? pointers.join(" · ")
      : `Pull up a chair and say hello.`);

  return { channel, dm, public: publicGreeting };
}
