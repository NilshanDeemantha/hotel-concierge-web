"use client";

import { useState } from "react";
import { AdminStatCard, AdminStatePanel, AdminStatsGrid } from "@/components/admin/AdminPrimitives";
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
    setSelectedId,
    clearSelection,
    setDraft,
    sendReply,
    handBack,
  } = useConversationThread();
  const [filter, setFilter] = useState<ConversationFilter>("all");
  const [search, setSearch] = useState("");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="chat" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="chat" message={CONVERSATIONS_TEXT.empty} />;

  const waitingCount = list.data.filter((item) => item.needsAdmin).length;
  const xeniaHandledCount = list.data.length - waitingCount;
  const query = search.trim().toLowerCase();

  const filteredConversations = list.data.filter((conversation) => {
    if (filter === "waiting" && !conversation.needsAdmin) return false;
    if (!query) return true;
    const guest = (guestNames[conversation.uid] ?? "").toLowerCase();
    const reason = (conversation.escalationReason ?? "").toLowerCase();
    return guest.includes(query) || reason.includes(query);
  });

  return (
    <ConversationsStack>
      <AdminStatsGrid $columns={3}>
        <AdminStatCard icon="chat" value={list.data.length} label={CONVERSATIONS_TEXT.statTotal} tone="brand" />
        <AdminStatCard
          icon="bell"
          value={waitingCount}
          label={CONVERSATIONS_TEXT.statWaiting}
          tone={waitingCount > 0 ? "danger" : "ok"}
        />
        <AdminStatCard
          icon="sparkles"
          value={xeniaHandledCount}
          label={CONVERSATIONS_TEXT.statHandledByXenia}
          tone="ok"
        />
      </AdminStatsGrid>

      <SplitShell>
        <ConversationList
          conversations={filteredConversations}
          guestNames={guestNames}
          selectedId={selectedId}
          filter={filter}
          waitingCount={waitingCount}
          totalCount={list.data.length}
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
          onBack={clearSelection}
          onDraftChange={setDraft}
          onSend={sendReply}
          onHandBack={handBack}
        />
      </SplitShell>
    </ConversationsStack>
  );
}
