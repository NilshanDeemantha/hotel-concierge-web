"use client";

import type { User } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { resolveAdminClaim, subscribeToAuthState } from "@/services/auth.service";
import type { AuthState } from "@/types/auth";

const AuthContext = createContext<AuthState | null>(null);

/**
 * Single root-level Firebase Auth subscription and admin-claim resolver.
 * Prevents duplicate `onAuthStateChanged` listeners and redundant token checks across components.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [claimState, setClaimState] = useState<{ uid: string; admin: boolean }>();

  useEffect(() => subscribeToAuthState(setUser), []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    // Force refresh so a freshly granted admin claim takes effect immediately.
    resolveAdminClaim(user, true).then((admin) => {
      if (active) setClaimState({ uid: user.uid, admin });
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

  const value = useMemo<AuthState>(() => ({ user, isAdmin }), [user, isAdmin]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
