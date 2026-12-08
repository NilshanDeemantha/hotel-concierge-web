import { useCallback, useEffect, useState } from "react";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useAuth } from "@/providers/AuthProvider";
import { rememberChatState, wasChatClosed } from "@/utils/storage";

/** Combines shared auth state with per-tab chat panel visibility and Escape-key dismissal. */
export function useChatPanelState() {
  const { user, isAdmin } = useAuth();
  const sessionKey = user ? `${user.uid}:${user.metadata.lastSignInTime ?? ""}` : null;
  const [preference, setPreference] = useState<{ sessionKey: string; open: boolean } | null>(null);

  useEffect(() => {
    if (user === null) rememberChatState(null);
  }, [user]);

  // Opens automatically after login unless the visitor already closed it in this tab.
  const open = sessionKey ? (preference?.sessionKey === sessionKey ? preference.open : !wasChatClosed()) : false;

  const setOpen = useCallback(
    (next: boolean) => {
      rememberChatState(next ? "open" : "closed");
      if (sessionKey) setPreference({ sessionKey, open: next });
    },
    [sessionKey],
  );

  // Staff do not use Xenia: hide launcher and panel for admins or while claims are resolving.
  const chatAllowed = isAdmin === false;
  const showPanel = Boolean(user) && open && chatAllowed;

  const closePanel = useCallback(() => setOpen(false), [setOpen]);
  useEscapeKey(showPanel, closePanel);

  return { user, open, setOpen, closePanel, chatAllowed, showPanel };
}
