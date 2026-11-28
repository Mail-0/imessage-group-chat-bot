import { createKeikiHandler } from '@onkeiki/ai-sdk'
import { waitUntil } from '@vercel/functions'
import { stepCountIs, streamText } from 'ai'
import { isAddressed } from '@/lib/addressed'
import { instructions, model } from '@/lib/agent'
import { productTools } from '@/lib/tools'

// Keiki POSTs one signed turn per inbound batch. In a group chat the bot only
// answers when someone addresses it. Returning nothing completes the turn
// without sending a message.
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
