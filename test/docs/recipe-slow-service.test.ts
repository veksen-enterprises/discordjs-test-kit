import {
  Client,
  Events,
  GatewayIntentBits,
  SlashCommandBuilder,
} from "discord.js";
import { expect, it } from "vitest";
import { createDiscord } from "../../src/index.js";

// The bot: /define looks a word up in an outside service, which can take longer than the 3
// seconds Discord gives a reply, so it defers first. The service is passed in, so a test can
// stand in for it; Discord itself is never stubbed.
type Dictionary = (word: string) => Promise<string>;

const commands = [
  new SlashCommandBuilder()
    .setName("define")
    .setDescription("Define a word")
    .addStringOption((o) =>
      o.setName("word").setDescription("The word").setRequired(true),
    )
    .toJSON(),
];

function createBot(dictionary: Dictionary, clientOptions = {}) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds],
    ...clientOptions,
  });
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    await interaction.deferReply();
    const word = interaction.options.getString("word", true);
    try {
      await interaction.editReply(`**${word}**: ${await dictionary(word)}`);
    } catch {
      await interaction.editReply(`I couldn't look up "${word}" right now.`);
    }
  });
  return client;
}

async function startBot(dictionary: Dictionary) {
  const discord = await createDiscord();
  const server = discord.guild("My Server");
  const generalChannel = discord.textChannel(server, "general");
  const alice = discord.member(server, "Alice");
  await discord.start(createBot(dictionary, discord.clientOptions), {
    commands,
  });
  return { generalChannel, alice };
}

it("answers once the lookup finishes", async () => {
  const slowDictionary: Dictionary = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return "a small furry animal";
  };
  const { generalChannel, alice } = await startBot(slowDictionary);

  // runCommand resolves with the reply that replaces "thinking…".
  const reply = await alice.runCommand(generalChannel, "define", {
    word: "cat",
  });

  expect(reply.content).toBe("**cat**: a small furry animal");
});

it("tells the member when the service fails", async () => {
  const brokenDictionary: Dictionary = async () => {
    throw new Error("503 from the dictionary");
  };
  const { generalChannel, alice } = await startBot(brokenDictionary);

  const reply = await alice.runCommand(generalChannel, "define", {
    word: "cat",
  });

  expect(reply.content).toBe(`I couldn't look up "cat" right now.`);
});
