import { useSyncExternalStore } from "react";
import { ADMIN_HEADER_SLOT_ID } from "@/constants/domain";

const noopSubscribe = () => () => {};
const getSlotElement = () => document.getElementById(ADMIN_HEADER_SLOT_ID);
const getServerSnapshot = () => null;

/** Returns the portal target element beside the admin page title for section-level action buttons. */
export function useHeaderSlot(): HTMLElement | null {
  return useSyncExternalStore(noopSubscribe, getSlotElement, getServerSnapshot);
}
