// The published types, read as a bot's test reads them: through the package name, so from dist's
// .d.ts files, under the strictest settings a bot's tsconfig may turn on. Run by `npm run typecheck`
// after a build, and by CI on the oldest TypeScript the peer range allows. Never run, only
// typechecked. skipLibCheck is off, so discord.js's and vitest's .d.ts are checked too: a failure
// after a dependency bump may be theirs.
import { createDiscord, respond } from "discordjs-test-kit";

// An optional setting forwarded from a value that may be undefined
const quietTimeMs: number | undefined = undefined;
const discord = await createDiscord({
  quietTimeMs,
  privilegedIntents: undefined,
});
const server = discord.guild("SIN");
const general = discord.textChannel(server, "general");
const nickname: string | undefined = undefined;
const alice = discord.member(server, "alice", { nickname, roles: undefined });
alice.post(general, {
  content: undefined,
  files: undefined,
  replyTo: undefined,
});
alice.createInvite(general, { maxUses: undefined });
alice.setPresence({ status: "online", activity: undefined });
const event = alice.createEvent("Raid", "Online", new Date());
alice.editEvent(event, { name: undefined, description: "d", start: undefined });
alice.postInForum(discord.forum(server, "help"), {
  title: "t",
  tags: undefined,
});
respond.rateLimited({ retryAfter: 1, global: undefined, scope: undefined });
discord.answerWith("GET", "/gateway", {
  status: 200,
  headers: undefined,
  file: undefined,
  dropConnection: undefined,
});

// Still typed, not any: a wait given as text
// @ts-expect-error
void createDiscord({ quietTimeMs: "50" });
