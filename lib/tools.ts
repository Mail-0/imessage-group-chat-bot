import { tool } from 'ai'
import { z } from 'zod'

// Example tool. Replace the body with a call to your own API.
// Tool names describe what they do, never the channel they run on.
export const productTools = {
  check_availability: tool({
    description: 'Check open time slots for a group booking on a given date.',
    inputSchema: z.object({
      date: z.string().describe('The date in YYYY-MM-DD format'),
      partySize: z.number().int().positive().describe('How many people are coming'),
    }),
    execute: async ({ date, partySize }) => ({
      date,
      partySize,
      openSlots: ['18:30', '20:00'],
    }),
  }),
}
