import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type Unsubscribe, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { RegisterDetails } from "@/types/auth";
import { apiPost } from "./http.service";

/** Creates a user account and guest profile via the backend API. */
export function registerAccount(details: RegisterDetails): Promise<void> {
  return apiPost("register", details);
}

/** Signs in with email and password and returns the authenticated Firebase user. */
export async function signInWithEmail(email: string, password: string): Promise<User> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

/** Signs out the current Firebase user. */
export function signOutUser(): Promise<void> {
  return signOut(auth);
}

/** Subscribes to Firebase Auth session changes. */
export function subscribeToAuthState(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

/** Checks whether the user's ID token carries the `admin` custom claim. */
export async function resolveAdminClaim(user: User, forceRefresh = false): Promise<boolean> {
  try {
    const tokenResult = await user.getIdTokenResult(forceRefresh);
    return tokenResult.claims.admin === true;
  } catch {
    return false;
  }
}
