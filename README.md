# AI bot for iMessage group chats
Put your product in iMessage with Keiki as a group chat member that stays quiet until someone says its name. Your code, your model, your servers. Keiki only handles the channels.

**Text it now:** text `K-XXXX` to the Keiki test line: [sms:+1XXXXXXXXXX?&body=K-XXXX](sms:+1XXXXXXXXXX?&body=K-XXXX), then add that number to a group chat and mention it.

<!-- YouTube demo: replace VIDEO_ID once the clip is uploaded -->
[![Demo: mentioning the bot in an iMessage group chat](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=VIDEO_ID)

Template page: [onkeiki.com/templates/imessage-group-chat-bot](https://onkeiki.com/templates/imessage-group-chat-bot?ref=gh-imessage-group-chat-bot) · Guide: [How do I add an AI bot to an iMessage group chat?](https://onkeiki.com/content/how-do-i-add-an-ai-bot-to-an-imessage-group-chat?ref=gh-imessage-group-chat-bot) · Docs: [External harness](https://onkeiki.com/docs/external-harness)

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Mail-0/imessage-group-chat-bot&env=OPENAI_API_KEY&project-name=imessage-group-chat-bot)

Then connect it to a Keiki agent from the project folder:

```sh
npx @onkeiki/cli init --dispatch-url https://your-app.example.com/api/keiki
```

`init` signs you in, sets the dispatch URL on your agent and writes `KEIKI_SIGNING_SECRET` to `.env.local`. Add the same value to your Vercel project's environment variables and redeploy.

On the agent page in Keiki, turn on **Group chats** and set **Group replies** to **Auto**. With Auto, Keiki hands every group message to this app and the app decides when to speak. [Attach an iMessage line](https://onkeiki.com/docs/channels#imessage-lines) that supports groups, add it to a group chat and mention the agent by name.

Run it locally:

```sh
cp .env.example .env.local   # add OPENAI_API_KEY
npm install
npm run dev
npx @onkeiki/cli init        # use a tunnel URL (e.g. ngrok) ending in /api/keiki
```

## The code

The mention check is one function, [`lib/addressed.ts`](lib/addressed.ts):

```ts
export function isAddressed(turn: KeikiTurn): boolean {
  if (!isGroupTurn(turn)) return true
  return turn.messages.some((message: GroupMessage) => message.mentionsAgent === true)
}
```

The route, [`app/api/keiki/route.ts`](app/api/keiki/route.ts), returns nothing when the bot was not addressed. The handler then completes the turn without sending a message:

```ts
export const POST = createKeikiHandler({
  waitUntil,
  onTurn: async ({ turn, instructions: keikiInstructions, messages, tools, prepareStep, abortSignal }) => {
    if (!isAddressed(turn)) return

    return streamText({
      model,
      instructions: [instructions, keikiInstructions].filter(Boolean).join('\n\n'),
      messages,
      tools: { ...(await tools()), ...productTools },
      stopWhen: stepCountIs(8),
      prepareStep,
      abortSignal,
    })
  },
})
```

| File | What it does |
|---|---|
| [`app/api/keiki/route.ts`](app/api/keiki/route.ts) | Receives each turn from Keiki, skips it or runs `streamText` |
| [`lib/addressed.ts`](lib/addressed.ts) | Detects group turns and whether a message addressed the bot |
| [`lib/agent.ts`](lib/agent.ts) | The model and the group chat instructions |
| [`lib/tools.ts`](lib/tools.ts) | Your tools. `check_availability` is a stub to replace with your API |

## How it works

1. Someone in an iMessage group chat writes a message. The group includes your agent's line.
2. Keiki sends a signed turn to `/api/keiki`. In a group, each message has a `sender` (phone or email, plus a name when Keiki knows one) and `mentionsAgent`, which is true when the message names the agent, @-mentions it or replies to one of its messages.
3. `createKeikiHandler` from [`@onkeiki/ai-sdk`](https://www.npmjs.com/package/@onkeiki/ai-sdk) verifies the signature and acknowledges the request. Unsigned requests get a `401`.
4. `isAddressed` reads those fields. If nobody addressed the bot, `onTurn` returns nothing and the turn completes silently. The message stays in the group's history, so the bot has context the next time someone asks it something.
5. If someone did, your `streamText` call runs on your server with your model and tools, and Keiki delivers the reply into the group. One-to-one chats have no `sender`, so the bot always answers them.

## FAQ

### How do I add an AI bot to an iMessage group chat?
Deploy this app, point a Keiki agent at `/api/keiki` with `npx @onkeiki/cli init`, turn on Group chats with Group replies set to Auto, and add the agent's iMessage line to the group. The bot reads every message and answers when someone uses its name.

### What counts as mentioning the bot?
Keiki sets `mentionsAgent` when a message contains the agent's name or the first word of it, uses `@name`, or replies to one of the agent's messages. Keiki removes the name from the message text, so the app reads the flag instead of searching the text.

### Why set Group replies to Auto?
With the default setting, Keiki already filters the group and sends the app only the messages it thinks are for the agent. Auto sends every message, so the rule for when to answer lives in your code in `lib/addressed.ts`, where you can change it.

### Does the bot see messages it does not answer?
Yes. Every turn reaches your app, and unanswered messages stay in the conversation history Keiki sends with later turns. Your model sees who said what, labelled with each sender's name, when it finally answers.

### Can I change when it speaks up?
Yes. `isAddressed` is a plain function over the turn. You could answer questions that end in a question mark, answer only one person, or stay silent outside certain hours. Keep the check in that file so the route stays the same.

### Which lines support group chats?
iMessage groups work on Keiki lines that support them, dedicated or shared. See [Group chats](https://onkeiki.com/docs/cloud-agents#group-chats) in the docs for the current list.

## Links

- Template page: [onkeiki.com/templates/imessage-group-chat-bot](https://onkeiki.com/templates/imessage-group-chat-bot?ref=gh-imessage-group-chat-bot)
- Guide: [How do I add an AI bot to an iMessage group chat?](https://onkeiki.com/content/how-do-i-add-an-ai-bot-to-an-imessage-group-chat?ref=gh-imessage-group-chat-bot)
- Docs: [External harness turn payload](https://onkeiki.com/docs/external-harness), [AI SDK integration](https://onkeiki.com/docs/ai-sdk), [Group chats](https://onkeiki.com/docs/cloud-agents#group-chats)
- Starter for one-to-one chats: [imessage-ai-sdk-starter](https://github.com/Mail-0/imessage-ai-sdk-starter)

## License

MIT
