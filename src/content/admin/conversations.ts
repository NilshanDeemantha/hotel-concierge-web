export const CONVERSATIONS_TEXT = {
  listLabel: "Conversations",
  empty: "No conversations yet.",
  unknownGuest: "Unknown guest",
  messages: (count: number) => `${count} ${count === 1 ? "message" : "messages"}`,
  back: "Back to conversations",
  choose: "Choose a conversation to read it.",
  emptyThread: "This conversation has no messages.",
  placeholder: "Reply as staff…",
  send: "Send",
  sendFailed: "Could not send. Try again.",
  needsReply: "Needs a reply",
  needsReplyCount: (count: number) => `${count} ${count === 1 ? "conversation needs" : "conversations need"} a reply`,
  waitingBanner:
    "Xenia could not answer this and is waiting for you. Reply to the guest, and she takes the conversation back.",
  handBack: "Hand back to Xenia",
  handBackFailed: "Could not hand it back. Try again.",
  roles: {
    user: "Guest",
    assistant: "Xenia",
    staff: "Staff",
  } as Record<string, string>,
} as const;
