import { useAuth } from "@/providers/AuthProvider";

/** Whether the signed-in user holds the restaurant staff claim: undefined while checking, false when signed out. */
export function useIsRestaurant() {
  return useAuth().isRestaurant;
}
