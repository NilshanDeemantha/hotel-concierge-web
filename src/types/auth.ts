import type { User } from "firebase/auth";

export type AuthMode = "login" | "signup";

export type StaffRole = "admin" | "restaurant" | "roomService";

export type Permission =
  | "conversations.manage"
  | "bookings.manage"
  | "payments.view"
  | "dining.manage"
  | "rooms.manage"
  | "room_service.charges"
  | "access.manage";

export type RegisterDetails = {
  name: string;
  phone: string;
  email: string;
  password: string;
  /** One-time WhatsApp sign-up link token: adds this login to the guest's WhatsApp booking account. */
  invite?: string;
  /** Admin-issued staff sign-up invite token: creates a staff account with the assigned roles & permissions. */
  staffInvite?: string;
};

export type StaffClaims = {
  isAdmin: boolean;
  isRestaurant: boolean;
  isRoomService: boolean;
  permissions: Permission[];
};

export type AuthState = {
  /** undefined while Firebase Auth is initializing, null when signed out. */
  user: User | null | undefined;
  /** undefined while the admin claim is being checked, false when signed out or non-admin. */
  isAdmin: boolean | undefined;
  /** undefined while the restaurant claim is being checked, false when signed out or non-restaurant. */
  isRestaurant: boolean | undefined;
  /** undefined while the roomService claim is being checked, false when signed out or non-room-service. */
  isRoomService: boolean | undefined;
  /** Granular permissions assigned separately from base roles. */
  permissions: Permission[];
};

export type AccessUserRecord = {
  uid: string;
  email: string;
  displayName: string;
  roles: StaffRole[];
  permissions: Permission[];
  disabled: boolean;
  createdAt: string | null;
};

export type InviteStatus = "pending" | "used" | "revoked" | "expired";

export type StaffInviteRecord = {
  inviteId: string;
  email: string;
  roles: StaffRole[];
  permissions: Permission[];
  invitedByEmail: string;
  status: InviteStatus;
  createdAt: string | null;
  expireAt: string | null;
  usedAt: string | null;
  revokedAt: string | null;
};

export type AccessListResponse = {
  users: AccessUserRecord[];
  invites: StaffInviteRecord[];
};

export type InviteStaffResponse = {
  status: string;
  inviteId: string;
  email: string;
  roles: StaffRole[];
  permissions: Permission[];
  inviteUrl: string;
  emailSent: boolean;
};
