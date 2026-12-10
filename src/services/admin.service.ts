import { authenticatedPost } from "./http.service";

/** Posts a staff reply into a guest conversation. */
export function sendStaffMessage(conversationId: string, text: string): Promise<void> {
  return authenticatedPost("admin_send_message", { conversationId, text });
}

/** Hands an escalated conversation back to Xenia without sending a staff reply. */
export function handBackConversation(conversationId: string): Promise<void> {
  return authenticatedPost("admin_hand_back", { conversationId });
}

/** Archives or restores (unarchives) a guest conversation manually from the staff console. */
export function setConversationArchived(conversationId: string, archived: boolean): Promise<void> {
  return authenticatedPost("admin_archive_conversation", { conversationId, archived });
}
