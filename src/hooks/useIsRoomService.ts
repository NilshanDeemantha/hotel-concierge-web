import { useAuth } from "@/providers/AuthProvider";

/** Whether the signed-in user holds the roomService staff claim: undefined while checking, false when signed out. */
export function useIsRoomService() {
  return useAuth().isRoomService;
}
