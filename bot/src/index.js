/**
 * MIKERO SMP bot.
 *
 * Bot token only. This process never touches a user account, never reads
 * browser cookies, and never automates a human's session — that is a self-bot,
 * it violates Discord's Terms of Service, and it risks the account the whole
 * community depends on.
 *
 * Every write is wrapped in the guild guard. See src/guard.js.
 */

import {
  Client,
  Events,
  GatewayIntentBits,
  Partials,
} from "discord.js";

import { loadConfig, inviteUrl } from "./config.js";
import {
  ALLOWED_GUILD_ID,
  assertGuild,
  checkGuildName,
  isAllowedGuild,
} from "./guard.js";
import { handleCommand } from "./commands.js";
import { buildWelcome } from "./welcome.js";

const config = loadConfig();

const client = new Client({
  // Least privilege here too: only what the features need. GuildMembers is a
  // privileged intent and must be enabled in the Developer Portal — it is
  // required for the join welcome and for nothing else.
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  partials: [Partials.GuildMember],
});

client.once(Events.ClientReady, async (c) => {
  console.log(`[bot] logged in as ${c.user.tag}`);

  const guild = c.guilds.cache.get(ALLOWED_GUILD_ID);
  if (!guild) {
    console.error(
      `[bot] Not a member of ${ALLOWED_GUILD_ID}. Add it with:\n` +
        `      ${inviteUrl(config.clientId)}`,
    );
    return;
  }

  // ID already matched; this only reports a rename.
  checkGuildName(guild);
  console.log(
    `[bot] watching ${guild.name} (${guild.id}) — ${guild.memberCount} members` +
      (config.dryRun ? " — DRY RUN, no writes will be sent" : ""),
  );

  // Leave anything else immediately. A bot sitting in a server it was never
  // meant to join is an accident waiting for a careless command.
  for (const [id, other] of c.guilds.cache) {
    if (id === ALLOWED_GUILD_ID) continue;
    console.warn(`[bot] leaving unexpected guild ${other.name} (${id})`);
    if (!config.dryRun) await other.leave().catch(() => {});
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  // Fail closed, and say why, rather than silently ignoring.
  try {
    assertGuild(interaction, `/${interaction.commandName}`);
  } catch (err) {
    console.warn(`[guard] ${err.message}`);
    await interaction
      .reply({
        content:
          "This command only works inside the MIKERO SMP server.",
        ephemeral: true,
      })
      .catch(() => {});
    return;
  }

  try {
    await handleCommand(interaction, config);
  } catch (err) {
    console.error(`[bot] /${interaction.commandName} failed:`, err);
    const message = "Something went wrong running that. It has been logged.";
    if (interaction.deferred || interaction.replied) {
      await interaction.followUp({ content: message, ephemeral: true }).catch(() => {});
    } else {
      await interaction.reply({ content: message, ephemeral: true }).catch(() => {});
    }
  }
});

client.on(Events.GuildMemberAdd, async (member) => {
  if (!isAllowedGuild(member.guild)) return;
  // Discord's own bot flag — real humans only, and no welcome spam for bots.
  if (member.user.bot) return;

  const welcome = await buildWelcome(member, config);
  if (!welcome) return;

  if (config.dryRun) {
    console.log(`[dry-run] would welcome ${member.user.tag}`);
    return;
  }

  // DMs are commonly closed; that is normal and not an error worth shouting
  // about. The public channel greeting is the one that matters.
  await member.send(welcome.dm).catch(() => {});
  if (welcome.channel) {
    await welcome.channel.send(welcome.public).catch((err) => {
      console.warn(`[bot] could not post welcome: ${err.message}`);
    });
  }
});

client.on(Events.Error, (err) => console.error("[bot] client error:", err));

process.on("SIGINT", () => {
  console.log("\n[bot] shutting down");
  client.destroy();
  process.exit(0);
});

client.login(config.token);
