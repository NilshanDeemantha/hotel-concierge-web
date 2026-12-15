import type { User } from "firebase/auth";

export type AuthMode = "login" | "signup";

export type RegisterDetails = {
  name: string;
  phone: string;
  email: string;
  password: string;
  /** One-time WhatsApp sign-up link token: adds this login to the guest's WhatsApp booking account. */
  invite?: string;
};

export type StaffClaims = {
  isAdmin: boolean;
  isRestaurant: boolean;
  isRoomService: boolean;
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
};
