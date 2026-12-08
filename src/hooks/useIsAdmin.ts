import { useAuth } from "@/providers/AuthProvider";

/** Whether the signed-in user holds the admin claim: undefined while checking, false when signed out. */
export function useIsAdmin() {
  return useAuth().isAdmin;
}
