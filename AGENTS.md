# Working on this repo

This is a public starter: a Next.js app that joins iMessage group chats through Keiki and answers with the Vercel AI SDK only when someone addresses it.

- Use only real `@onkeiki/*` exports. Check the package's types in `node_modules/@onkeiki/*` before using an API. Turn fields that are documented but not yet in the published types (`sender`, `mentionsAgent`) are declared in `lib/addressed.ts` and nowhere else.
- Agent tools are channel-neutral (`check_availability`, `lookup_order`, `reply`, `send_file`), never named after a channel (`imessage_*`).
- Secrets live only in environment variables. `.env` and `.env*.local` stay gitignored; `.env.example` lists every variable with no values.
- Keep the app small and readable: one file per concern, no frameworks beyond Next.js and the AI SDK.
- README claims must match the code. Update the README in the same commit as the code it describes.
- Copy follows Keiki positioning: "Put your product in iMessage". Say "your product", not "your company" or "business". Don't name competitors, write comparison copy, or make unconfirmed claims.
- Before pushing, run `npm run typecheck` and `npm run build`.
