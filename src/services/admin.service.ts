import type { AccessListResponse, InviteStaffResponse, Permission, StaffRole } from "@/types/auth";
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

/** Lists Firebase Auth users (with roles & separate permissions) and recent staff invites. */
export function listAccessUsersAndInvites(): Promise<AccessListResponse> {
  return authenticatedPost("admin_list_access", {});
}

/** Sends a one-time role & permission sign-up invite link to an email address. */
export function inviteStaffUser(payload: {
  email: string;
  roles: StaffRole[];
  permissions: Permission[];
}): Promise<InviteStaffResponse> {
  return authenticatedPost("admin_invite_staff", payload);
}

/** Updates a user's roles and granular permissions independently. */
export function updateUserAccess(payload: {
  uid: string;
  roles: StaffRole[];
  permissions: Permission[];
}): Promise<{ status: string; uid: string; roles: StaffRole[]; permissions: Permission[] }> {
  return authenticatedPost("admin_update_user_access", payload);
}

/** Revokes a pending staff sign-up invite link. */
export function revokeStaffInvite(inviteId: string): Promise<{ status: string; inviteId: string }> {
  return authenticatedPost("admin_revoke_invite", { inviteId });
}

/** Submits a cleaned room: the ticked checklist and the video already uploaded under `videoId`. */
export function submitCleaning(payload: {
  roomId: string;
  videoId: string;
  checklist: string[];
  durationSeconds: number;
}): Promise<{ cleaningId: string }> {
  return authenticatedPost("submit_cleaning", payload);
}

/** Approves a cleaned room, or sends it back with a note saying what to clean and film again. */
export function reviewCleaning(cleaningId: string, approved: boolean, note = ""): Promise<void> {
  return authenticatedPost("admin_review_cleaning", { cleaningId, approved, note });
}

/** Gives a room's next cleaning to one room service staff member, or to nobody when `uid` is null. */
export function assignCleaning(roomId: string, uid: string | null): Promise<void> {
  return authenticatedPost("admin_assign_cleaning", { roomId, uid });
}
