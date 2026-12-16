import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { CHAT_TEXT } from "@/content/chat";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useAuth } from "@/providers/AuthProvider";
import { readChatDraft, rememberChatDraft, rememberChatState, wasChatClosed } from "@/utils/storage";

/** Combines shared auth state with per-tab chat panel visibility, prompt drafts, and Escape dismissal. */
export function useChatPanelState() {
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const isStaff =
    isAdmin === true || isRestaurant === true || isRoomService === true || permissions.length > 0;
  // Internal staff (roles or granular permissions) do not use Xenia: hide launcher and panel for staff or while claims resolve.
  const chatAllowed =
    isAdmin === false && isRestaurant === false && isRoomService === false && permissions.length === 0;

  const sessionKey = user ? `${user.uid}:${user.metadata.lastSignInTime ?? ""}` : null;
  const [preference, setPreference] = useState<{ sessionKey: string; open: boolean } | null>(null);
  const [draft, setDraftState] = useState<string>(() => readChatDraft());

  useEffect(() => {
    if (user === null) rememberChatState(null);
  }, [user]);

  const setDraft = useCallback((next: string) => {
    setDraftState(next);
    rememberChatDraft(next);
  }, []);

  // Opens automatically after login unless the visitor already closed it in this tab.
  const open = sessionKey ? (preference?.sessionKey === sessionKey ? preference.open : !wasChatClosed()) : false;

  const setOpen = useCallback(
    (next: boolean) => {
      if (next && isStaff) {
        toast.info(CHAT_TEXT.staffUnavailable);
        return;
      }
      rememberChatState(next ? "open" : "closed");
      if (sessionKey) setPreference({ sessionKey, open: next });
    },
    [isStaff, sessionKey],
  );

  const openWithPrompt = useCallback(
    (prompt: string) => {
      if (isStaff) {
        toast.info(CHAT_TEXT.staffUnavailable);
        return;
      }
      setDraft(prompt);
      setOpen(true);
    },
    [isStaff, setDraft, setOpen],
  );

  const showPanel = Boolean(user) && open && chatAllowed;

  const closePanel = useCallback(() => setOpen(false), [setOpen]);
  useEscapeKey(showPanel, closePanel);

  return { user, open, setOpen, closePanel, draft, setDraft, openWithPrompt, chatAllowed, showPanel };
}
