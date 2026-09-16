/**
 * Slash commands.
 *
 * Read-only commands are open to everyone. Anything that writes to the server
 * is gated on Discord's own permission system rather than a role-name list —
 * names drift, permission flags do not.
 *
 * Every handler runs after the guild guard in index.js, and the structural
 * ones assert again at the point of the write. Two checks is correct here:
 * one for the interaction, one for the operation.
 */

import {
  ChannelType,
  EmbedBuilder,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { ALLOWED_GUILD_ID, assertGuild } from "./guard.js";
import { findChannel } from "./welcome.js";

const GOLD = 0xe3c076;

/* ------------------------------------------------------------------ *
 * Definitions — registered by src/register.js
 * ------------------------------------------------------------------ */

export const commands = [
  new SlashCommandBuilder()
    .setName("mikero")
    .setDescription("MIKERO SMP tools")
    .addSubcommand((s) =>
      s.setName("status").setDescription("Server status and member count"),
    )
    .addSubcommand((s) =>
      s.setName("server").setDescription("How to join the Minecraft server"),
    )
    .addSubcommand((s) =>
      s.setName("faq").setDescription("Answers to the usual questions"),
    )
    .addSubcommand((s) =>
      s.setName("growth").setDescription("Real growth numbers for this server"),
    )
    .addSubcommand((s) =>
      s
        .setName("verify")
        .setDescription("Confirm the bot is bound to the right server"),
    )
    .addSubcommand((s) =>
      s.setName("channels").setDescription("Audit the current channel layout"),
    )
    .addSubcommand((s) =>
      s
        .setName("announce")
        .setDescription("Post an announcement (staff only)")
        .addStringOption((o) =>
          o.setName("message").setDescription("What to say").setRequired(true),
        )
        .addChannelOption((o) =>
          o
            .setName("channel")
            .setDescription("Where to post")
            .addChannelTypes(ChannelType.GuildText),
        ),
    )
    // Hides write subcommands from members who cannot use them anyway.
    .setDefaultMemberPermissions(null)
    .toJSON(),
];

/* ------------------------------------------------------------------ *
 * Dispatch
 * ------------------------------------------------------------------ */

export async function handleCommand(interaction, config) {
  if (interaction.commandName !== "mikero") return;

  const sub = interaction.options.getSubcommand();
  const handler = HANDLERS[sub];
  if (!handler) {
    await reply(interaction, `Unknown subcommand: ${sub}`);
    return;
  }
  await handler(interaction, config);
}

const ephemeral = { flags: MessageFlags.Ephemeral };

function reply(interaction, content, opts = ephemeral) {
  return interaction.reply({ content, ...opts });
}

/** Staff gate, by capability rather than by role name. */
function isStaff(interaction) {
  return (
    interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild) ?? false
  );
}

/* ------------------------------------------------------------------ *
 * Handlers
 * ------------------------------------------------------------------ */

const HANDLERS = {
  async status(interaction, config) {
    const g = interaction.guild;
    const embed = new EmbedBuilder()
      .setColor(GOLD)
      .setTitle("MIKERO SMP")
      .addFields(
        { name: "Members", value: `${g.memberCount}`, inline: true },
        {
          name: "Created",
          value: `<t:${Math.floor(g.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
      )
      .setFooter({ text: `Guild ${g.id}` });

    // Only state Minecraft status if something actually reported it. Silence
    // is correct; a fabricated "online" is not.
    const status = await fetchServerStatus(config);
    embed.addFields({
      name: "Minecraft server",
      value: status ?? "Status unavailable — check the website.",
    });

    await interaction.reply({ embeds: [embed], ...ephemeral });
  },

  async server(interaction, config) {
    // No IP is published here until one is verified. Inventing an address
    // sends people to a server that does not answer.
    await reply(
      interaction,
      `**Joining MIKERO SMP**\n\n` +
        `The Minecraft server details are published on the website once they ` +
        `are confirmed for the current season.` +
        (config.website ? `\n${config.website}` : "") +
        `\n\nIf you are already whitelisted, the address is in the server's ` +
        `own info channel.`,
    );
  },

  async faq(interaction, config) {
    await reply(
      interaction,
      `**What is MIKERO SMP?**\n` +
        `A Minecraft survival community, early in its first season, built to ` +
        `grow into something larger.\n\n` +
        `**How do I join?**\n` +
        `Start with the how-to-join channel` +
        (config.website ? ` or the website: ${config.website}` : "") +
        `.\n\n` +
        `**Is it modded?**\n` +
        `Check the how-to-join channel — that is kept current, this answer ` +
        `would go stale.\n\n` +
        `**How do I become staff or a creator?**\n` +
        `Take part first. Roles go to people already showing up.`,
    );
  },

  async growth(interaction) {
    const g = interaction.guild;
    const ageDays = Math.floor((Date.now() - g.createdTimestamp) / 86_400_000);
    const MILESTONES = [25, 50, 100, 250, 500, 750, 1000];
    const next = MILESTONES.find((m) => m > g.memberCount);

    await interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(GOLD)
          .setTitle("Growth — measured, not estimated")
          .addFields(
            { name: "Members now", value: `${g.memberCount}`, inline: true },
            { name: "Server age", value: `${ageDays} days`, inline: true },
            {
              name: "Next milestone",
              value: next
                ? `${next} (${next - g.memberCount} to go)`
                : "All tracked milestones reached",
            },
            {
              name: "Discord Discovery",
              value:
                g.memberCount >= 1000 && ageDays >= 56
                  ? "Member and age bars met — activity bars still apply."
                  : `Not yet eligible. Needs 1,000 members (have ` +
                    `${g.memberCount}) and 8 weeks of age (have ` +
                    `${Math.floor(ageDays / 7)}).`,
            },
          ),
      ],
      ...ephemeral,
    });
  },

  async verify(interaction, config) {
    const g = interaction.guild;
    const bound = g.id === ALLOWED_GUILD_ID;
    await reply(
      interaction,
      `${bound ? "✅" : "❌"} Guild \`${g.id}\`\n` +
        `${bound ? "Matches" : "Does NOT match"} the authorised guild ` +
        `\`${ALLOWED_GUILD_ID}\`.\n` +
        `Name: ${g.name}\n` +
        `Invite in use: ${config.invite}\n\n` +
        `_Identity is decided by ID. The name is only a cross-check._`,
    );
  },

  async channels(interaction) {
    assertGuild(interaction.guild, "channel audit");
    const g = interaction.guild;

    const byCategory = new Map();
    for (const c of g.channels.cache.values()) {
      if (c.type === ChannelType.GuildCategory) continue;
      const parent = c.parent?.name ?? "(no category)";
      if (!byCategory.has(parent)) byCategory.set(parent, []);
      byCategory.get(parent).push(c.name);
    }

    const lines = [...byCategory.entries()]
      .map(([cat, names]) => `**${cat}** — ${names.sort().join(", ")}`)
      .sort();

    await reply(
      interaction,
      lines.length
        ? `Current layout (${g.channels.cache.size} channels)\n\n${lines.join("\n")}`
        : "No channels visible to the bot.",
    );
  },

  async announce(interaction, config) {
    if (!isStaff(interaction)) {
      await reply(interaction, "That one is staff only.");
      return;
    }
    assertGuild(interaction.guild, "announcement");

    const message = interaction.options.getString("message", true);
    const target =
      interaction.options.getChannel("channel") ??
      findChannel(interaction.guild, ["announcements", "server-news"]);

    if (!target) {
      await reply(
        interaction,
        "No announcements channel found — name one, or pass `channel:`.",
      );
      return;
    }

    if (config.dryRun) {
      await reply(interaction, `[dry run] would post to <#${target.id}>.`);
      return;
    }

    await target.send({
      embeds: [new EmbedBuilder().setColor(GOLD).setDescription(message)],
      // Submitted text must never become an @everyone ping.
      allowedMentions: { parse: [] },
    });
    await reply(interaction, `Posted to <#${target.id}>.`);
  },
};

/**
 * Asks the website for real Minecraft server status.
 * Returns null on any failure — the caller then says nothing rather than
 * guessing.
 */
async function fetchServerStatus(config) {
  if (!config.website) return null;
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 4000);
    const res = await fetch(`${config.website}/api/server-status`, {
      signal: ac.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;

    const data = await res.json();
    if (data.unknown) return null;
    return data.online
      ? `🟢 Online — ${data.players?.online ?? 0} playing`
      : "🔴 Offline";
  } catch {
    return null;
  }
}
