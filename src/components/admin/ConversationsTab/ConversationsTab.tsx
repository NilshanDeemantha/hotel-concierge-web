"use client";

import { LoadError } from "@/components/admin/LoadError";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { ConversationList } from "./ConversationList";
import { SplitShell } from "./ConversationsTab.styles";
import { ConversationThread } from "./ConversationThread";
import { useConversationThread } from "./useConversationThread";

export function ConversationsTab() {
  const {
    list,
    thread,
    guestNames,
    selectedId,
    selectedConversation,
    selectedGuestName,
    draft,
    sending,
    handingBack,
    setSelectedId,
    clearSelection,
    setDraft,
    sendReply,
    handBack,
  } = useConversationThread();

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice>;
  if (list.data.length === 0) return <StatusNotice>{CONVERSATIONS_TEXT.empty}</StatusNotice>;

  return (
    <SplitShell>
      <ConversationList
        conversations={list.data}
        guestNames={guestNames}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <ConversationThread
        conversation={selectedConversation}
        guestName={selectedGuestName}
        thread={thread}
        draft={draft}
        sending={sending}
        handingBack={handingBack}
        onBack={clearSelection}
        onDraftChange={setDraft}
        onSend={sendReply}
        onHandBack={handBack}
      />
    </SplitShell>
  );
}
