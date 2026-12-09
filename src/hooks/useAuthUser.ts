import { useAuth } from "@/providers/AuthProvider";

/** The signed-in user: undefined while checking, null when signed out. */
export function useAuthUser() {
  return useAuth().user;
}
