import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { useConversations, useGuestNames, useMessages } from "@/hooks/admin/useAdminData";

/** Manages admin conversation list selection, thread subscription, staff replies, and hand-back actions. */
export function useConversationThread() {
  const list = useConversations();
  const [selectedId, setSelectedId] = useState<string>();
  const thread = useMessages(selectedId);
  const uids = useMemo(() => list.data?.map((conversation) => conversation.uid) ?? [], [list.data]);
  const guestNames = useGuestNames(uids);

  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [handingBack, setHandingBack] = useState(false);
  const [archiving, setArchiving] = useState(false);

  const selectedConversation = useMemo(
    () => list.data?.find((conversation) => conversation.id === selectedId),
    [list.data, selectedId],
  );

  const selectedGuestName = selectedConversation ? guestNames[selectedConversation.uid] : undefined;

  const sendReply = useCallback(async () => {
    const text = draft.trim();
    if (!selectedConversation || !text || sending) return;
    setSending(true);
    try {
      await selectedConversation.sendStaffMessage(text);
      setDraft(""); // Live query updates the message list automatically.
    } catch {
      toast.error(CONVERSATIONS_TEXT.sendFailed);
    } finally {
      setSending(false);
    }
  }, [draft, selectedConversation, sending]);

  const handBack = useCallback(async () => {
    if (!selectedConversation || handingBack) return;
    setHandingBack(true);
    try {
      await selectedConversation.handBack();
    } catch {
      toast.error(CONVERSATIONS_TEXT.handBackFailed);
    } finally {
      setHandingBack(false);
    }
  }, [selectedConversation, handingBack]);

  const toggleArchive = useCallback(async () => {
    if (!selectedConversation || archiving) return;
    const nextArchived = !selectedConversation.archived;
    setArchiving(true);
    try {
      await selectedConversation.setArchived(nextArchived);
      toast.success(nextArchived ? CONVERSATIONS_TEXT.archiveSuccess : CONVERSATIONS_TEXT.unarchiveSuccess);
    } catch {
      toast.error(CONVERSATIONS_TEXT.archiveFailed);
    } finally {
      setArchiving(false);
    }
  }, [selectedConversation, archiving]);

  const clearSelection = useCallback(() => setSelectedId(undefined), []);

  return {
    list,
    thread,
    guestNames,
    selectedId,
    selectedConversation,
    selectedGuestName,
    draft,
    sending,
    handingBack,
    archiving,
    setSelectedId,
    clearSelection,
    setDraft,
    sendReply,
    handBack,
    toggleArchive,
  };
}
