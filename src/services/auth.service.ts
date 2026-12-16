import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type Unsubscribe, type User } from "firebase/auth";
import { PERMISSION_SET } from "@/constants/permissions";
import { auth } from "@/lib/firebase";
import type { Permission, RegisterDetails, StaffClaims } from "@/types/auth";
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

/** Reads `admin`, `restaurant`, `roomService`, and granular `permissions` claims from the Firebase ID token. */
export async function resolveStaffClaims(user: User, forceRefresh = false): Promise<StaffClaims> {
  try {
    const tokenResult = await user.getIdTokenResult(forceRefresh);
    const rawPerms = tokenResult.claims.permissions;
    const permissions = Array.isArray(rawPerms)
      ? rawPerms.filter((item): item is Permission => typeof item === "string" && PERMISSION_SET.has(item as Permission))
      : [];
    return {
      isAdmin: tokenResult.claims.admin === true,
      isRestaurant: tokenResult.claims.restaurant === true,
      isRoomService: tokenResult.claims.roomService === true,
      permissions,
    };
  } catch {
    return { isAdmin: false, isRestaurant: false, isRoomService: false, permissions: [] };
  }
}

/** Checks whether the user's ID token carries the `admin` custom claim. */
export async function resolveAdminClaim(user: User, forceRefresh = false): Promise<boolean> {
  return (await resolveStaffClaims(user, forceRefresh)).isAdmin;
}
