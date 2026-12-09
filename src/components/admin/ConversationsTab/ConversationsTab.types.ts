import type { LiveQueryResult } from "@/hooks/admin/useLiveQuery";
import type { Conversation } from "@/models/Conversation";
import type { Message } from "@/models/Message";

export type ConversationFilter = "all" | "waiting";

export type ConversationListProps = {
  conversations: Conversation[];
  guestNames: Record<string, string>;
  selectedId: string | undefined;
  filter: ConversationFilter;
  waitingCount: number;
  totalCount: number;
  search: string;
  onFilterChange: (filter: ConversationFilter) => void;
  onSearchChange: (search: string) => void;
  onSelect: (conversationId: string) => void;
};

export type ConversationListItemProps = {
  conversation: Conversation;
  guestName: string;
  selected: boolean;
  onSelect: () => void;
};

export type EscalationBannerProps = {
  reason: string;
  handingBack: boolean;
  onHandBack: () => void;
};

export type StaffReplyComposerProps = {
  draft: string;
  sending: boolean;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
};

export type ConversationThreadProps = {
  conversation: Conversation | undefined;
  guestName: string | undefined;
  thread: LiveQueryResult<Message[]>;
  draft: string;
  sending: boolean;
  handingBack: boolean;
  onBack: () => void;
  onDraftChange: (value: string) => void;
  onSend: () => void;
  onHandBack: () => void;
};
