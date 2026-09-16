/**
 * Registers slash commands against the authorised guild only.
 *
 * Guild-scoped rather than global: guild commands update instantly, and the
 * scope is itself a safety property — these commands cannot appear anywhere
 * else, even if the bot is added to another server by mistake.
 */

import { REST, Routes } from "discord.js";
import { loadConfig } from "./config.js";
import { ALLOWED_GUILD_ID, assertGuild } from "./guard.js";
import { commands } from "./commands.js";

const config = loadConfig();
assertGuild(config.guildId, "command registration");

const rest = new REST({ version: "10" }).setToken(config.token);

const data = await rest.put(
  Routes.applicationGuildCommands(config.clientId, ALLOWED_GUILD_ID),
  { body: commands },
);

console.log(
  `[register] ${data.length} command(s) registered to guild ${ALLOWED_GUILD_ID}`,
);
