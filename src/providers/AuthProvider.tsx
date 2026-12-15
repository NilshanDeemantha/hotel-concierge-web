"use client";

import type { User } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { resolveStaffClaims, subscribeToAuthState } from "@/services/auth.service";
import type { AuthState } from "@/types/auth";

const AuthContext = createContext<AuthState | null>(null);

/**
 * Single root-level Firebase Auth subscription and staff-claim resolver (`admin`, `restaurant`, `roomService`).
 * Prevents duplicate `onAuthStateChanged` listeners and redundant token checks across components.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [claimState, setClaimState] = useState<{
    uid: string;
    admin: boolean;
    restaurant: boolean;
    roomService: boolean;
  }>();

  useEffect(() => subscribeToAuthState(setUser), []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    // Force refresh so freshly granted staff claims take effect immediately.
    resolveStaffClaims(user, true).then(({ isAdmin, isRestaurant, isRoomService }) => {
      if (active) {
        setClaimState({
          uid: user.uid,
          admin: isAdmin,
          restaurant: isRestaurant,
          roomService: isRoomService,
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

  const value = useMemo<AuthState>(
    () => ({ user, isAdmin, isRestaurant, isRoomService }),
    [user, isAdmin, isRestaurant, isRoomService],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
