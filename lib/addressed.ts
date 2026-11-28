import type { KeikiTurn, KeikiTurnMessage } from '@onkeiki/channels'

// Keiki sets these on iMessage group messages (see /docs/external-harness).
// They are newer than the published KeikiTurnMessage type, so they are declared here.
type GroupMessage = KeikiTurnMessage & {
  sender?: { id: string; name?: string }
  mentionsAgent?: boolean
}

// A group message carries its sender. One-to-one messages do not.
export function isGroupTurn(turn: KeikiTurn): boolean {
  return turn.messages.some((message: GroupMessage) => message.sender !== undefined)
}

// `mentionsAgent` is true when a message names the agent, @-mentions it or
// replies to one of its messages. Keiki strips the name from `text`, so this
// flag is the only record of it.
export function isAddressed(turn: KeikiTurn): boolean {
  if (!isGroupTurn(turn)) return true
  return turn.messages.some((message: GroupMessage) => message.mentionsAgent === true)
}
