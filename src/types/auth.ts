import type { User } from "firebase/auth";

export type AuthMode = "login" | "signup";

export type RegisterDetails = {
  name: string;
  phone: string;
  email: string;
  password: string;
};

export type AuthState = {
  /** undefined while Firebase Auth is initializing, null when signed out. */
  user: User | null | undefined;
  /** undefined while the admin claim is being checked, false when signed out or non-admin. */
  isAdmin: boolean | undefined;
};
