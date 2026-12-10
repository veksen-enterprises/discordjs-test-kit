import { Client, Events, GatewayIntentBits } from "discord.js";
import { expect, it } from "vitest";
import { createDiscord, Permission } from "../../src/index.js";

// The bot: greets each new member in #welcome and by DM.
function createBot(clientOptions = {}) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
    ...clientOptions,
  });
  client.on(Events.GuildMemberAdd, async (member) => {
    const welcome = member.guild.channels.cache.find(
      (channel) => channel.name === "welcome",
    );
    if (welcome?.isTextBased())
      await welcome.send(`Welcome to ${member.guild.name}, ${member}!`);
    await member.send("Read #rules to get started.").catch(() => {
      // Their DMs are closed: the channel greeting is enough.
    });
  });
  return client;
}

async function startBot() {
  const discord = await createDiscord();
  const server = discord.guild("My Server");
  const welcomeChannel = discord.textChannel(server, "welcome");
  await discord.start(createBot(discord.clientOptions), {
    permissions: Permission.SendMessages,
  });
  return { discord, server, welcomeChannel };
}

it("greets a member who joins, in #welcome and by DM", async () => {
  const { discord, server, welcomeChannel } = await startBot();

  // A member built after start joins while the bot is running.
  const carol = discord.member(server, "Carol");

  const greeting = await discord.waitForMessage(welcomeChannel, "Welcome");
  expect(greeting.content).toBe(`Welcome to My Server, <@${carol.id}>!`);
  await discord.waitForDM(carol, "Read #rules");
});

it("still greets in #welcome when the member's DMs are closed", async () => {
  const { discord, server, welcomeChannel } = await startBot();

  const carol = discord.member(server, "Carol");
  carol.closeDMs();

  await discord.waitForMessage(welcomeChannel, "Welcome");
  await discord.waitForIdle();
  expect(discord.dms(carol)).toEqual([]);
});
