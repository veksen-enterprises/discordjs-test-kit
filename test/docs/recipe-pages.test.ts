import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Client,
  EmbedBuilder,
  Events,
  GatewayIntentBits,
  SlashCommandBuilder,
} from "discord.js";
import { expect, it } from "vitest";
import { createDiscord } from "../../src/index.js";

// The bot: /leaderboard shows 5 players a page, with Previous and Next buttons that edit the
// same message.
const players = Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`);
const PAGE_SIZE = 5;
const lastPage = Math.ceil(players.length / PAGE_SIZE) - 1;

function leaderboardPage(page: number) {
  const shown = players.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  return {
    embeds: [
      new EmbedBuilder()
        .setTitle("Leaderboard")
        .setDescription(shown.join("\n"))
        .setFooter({ text: `Page ${page + 1} of ${lastPage + 1}` }),
    ],
    components: [
      new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder()
          .setCustomId(`page:${page - 1}`)
          .setLabel("Previous")
          .setStyle(ButtonStyle.Secondary)
          .setDisabled(page === 0),
        new ButtonBuilder()
          .setCustomId(`page:${page + 1}`)
          .setLabel("Next")
          .setStyle(ButtonStyle.Secondary)
          .setDisabled(page === lastPage),
      ),
    ],
  };
}

const commands = [
  new SlashCommandBuilder()
    .setName("leaderboard")
    .setDescription("Show the leaderboard")
    .toJSON(),
];

function createBot(clientOptions = {}) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds],
    ...clientOptions,
  });
  client.on(Events.InteractionCreate, async (interaction) => {
    if (interaction.isChatInputCommand())
      await interaction.reply(leaderboardPage(0));
    if (interaction.isButton() && interaction.customId.startsWith("page:"))
      await interaction.update(
        leaderboardPage(Number(interaction.customId.slice("page:".length))),
      );
  });
  return client;
}

it("turns the leaderboard's pages in place", async () => {
  const discord = await createDiscord();
  const server = discord.guild("My Server");
  const generalChannel = discord.textChannel(server, "general");
  const alice = discord.member(server, "Alice");
  await discord.start(createBot(discord.clientOptions), { commands });
  const leaderboard = await alice.runCommand(generalChannel, "leaderboard");
  expect(leaderboard.embeds[0]?.footer?.text).toBe("Page 1 of 3");

  await alice.click(leaderboard, "Next");
  await alice.click(leaderboard, "Next");

  // The bot edited the message the test already holds.
  expect(leaderboard.embeds[0]?.footer?.text).toBe("Page 3 of 3");
  expect(leaderboard.embeds[0]?.description).toBe("Player 11\nPlayer 12");
});

it("disables Previous on the first page, as the Discord app would", async () => {
  const discord = await createDiscord();
  const server = discord.guild("My Server");
  const generalChannel = discord.textChannel(server, "general");
  const alice = discord.member(server, "Alice");
  await discord.start(createBot(discord.clientOptions), { commands });
  const leaderboard = await alice.runCommand(generalChannel, "leaderboard");

  await expect(alice.click(leaderboard, "Previous")).rejects.toThrow(
    /disabled/,
  );
});
