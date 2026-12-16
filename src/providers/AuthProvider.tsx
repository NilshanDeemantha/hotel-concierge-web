"use client";

import type { User } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { resolveStaffClaims, subscribeToAuthState } from "@/services/auth.service";
import type { AuthState, Permission } from "@/types/auth";

const AuthContext = createContext<AuthState | null>(null);
const EMPTY_PERMISSIONS: Permission[] = [];

/**
 * Single root-level Firebase Auth subscription and staff-claim resolver (`admin`, `restaurant`, `roomService`, `permissions`).
 * Prevents duplicate `onAuthStateChanged` listeners and redundant token checks across components.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [claimState, setClaimState] = useState<{
    uid: string;
    admin: boolean;
    restaurant: boolean;
    roomService: boolean;
    permissions: Permission[];
  }>();

  useEffect(() => subscribeToAuthState(setUser), []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    // Force refresh so freshly granted staff claims take effect immediately.
    resolveStaffClaims(user, true).then(({ isAdmin, isRestaurant, isRoomService, permissions }) => {
      if (active) {
        setClaimState({
          uid: user.uid,
          admin: isAdmin,
          restaurant: isRestaurant,
          roomService: isRoomService,
          permissions,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [user]);

  const isAdmin = useMemo<boolean | undefined>(() => {
    if (user === undefined) return undefined;
    if (user === null) return false;
    return claimState?.uid === user.uid ? claimState.admin : undefined;
  }, [user, claimState]);

  const isRestaurant = useMemo<boolean | undefined>(() => {
    if (user === undefined) return undefined;
    if (user === null) return false;
    return claimState?.uid === user.uid ? claimState.restaurant : undefined;
  }, [user, claimState]);

  const isRoomService = useMemo<boolean | undefined>(() => {
    if (user === undefined) return undefined;
    if (user === null) return false;
    return claimState?.uid === user.uid ? claimState.roomService : undefined;
  }, [user, claimState]);

  const permissions = useMemo<Permission[]>(() => {
    if (!user || claimState?.uid !== user.uid) return EMPTY_PERMISSIONS;
    return claimState.permissions;
  }, [user, claimState]);

  const value = useMemo<AuthState>(
    () => ({ user, isAdmin, isRestaurant, isRoomService, permissions }),
    [user, isAdmin, isRestaurant, isRoomService, permissions],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
