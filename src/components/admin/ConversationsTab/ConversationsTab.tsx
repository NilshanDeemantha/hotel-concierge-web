"use client";

import { useState } from "react";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { ConversationList } from "./ConversationList";
import { ConversationsStack, SplitShell } from "./ConversationsTab.styles";
import type { ConversationFilter } from "./ConversationsTab.types";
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
    archiving,
    setSelectedId,
    clearSelection,
    setDraft,
    sendReply,
    handBack,
    toggleArchive,
  } = useConversationThread();
  const [filter, setFilter] = useState<ConversationFilter>("needs_reply");
  const [search, setSearch] = useState("");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="chat" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="chat" message={CONVERSATIONS_TEXT.empty} />;

  const activeCount = list.data.filter((item) => !item.archived).length;
  const archivedCount = list.data.length - activeCount;
  const waitingCount = list.data.filter((item) => !item.archived && item.needsAdmin).length;
  const counts = {
    needs_reply: waitingCount,
    active: activeCount,
    all: list.data.length,
    archive: archivedCount,
  };

  const query = search.trim().toLowerCase();

  const filteredConversations = list.data.filter((conversation) => {
    if (filter === "needs_reply" && (conversation.archived || !conversation.needsAdmin)) return false;
    if (filter === "active" && conversation.archived) return false;
    if (filter === "archive" && !conversation.archived) return false;
    if (!query) return true;
    const guest = (guestNames[conversation.uid] ?? "").toLowerCase();
    return guest.includes(query);
  });

  return (
    <ConversationsStack>
      <SplitShell>
        <ConversationList
          conversations={filteredConversations}
          guestNames={guestNames}
          selectedId={selectedId}
          filter={filter}
          counts={counts}
          search={search}
          onFilterChange={setFilter}
          onSearchChange={setSearch}
          onSelect={setSelectedId}
        />
        <ConversationThread
          conversation={selectedConversation}
          guestName={selectedGuestName}
          thread={thread}
          draft={draft}
          sending={sending}
          handingBack={handingBack}
          archiving={archiving}
          onBack={clearSelection}
          onDraftChange={setDraft}
          onSend={sendReply}
          onHandBack={handBack}
          onToggleArchive={toggleArchive}
        />
      </SplitShell>
    </ConversationsStack>
  );
}
