import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { ConversationListItem } from "./ConversationListItem";
import { ConversationListRoot } from "./ConversationsTab.styles";
import type { ConversationListProps } from "./ConversationsTab.types";

export function ConversationList({
  conversations,
  guestNames,
  selectedId,
  onSelect,
}: ConversationListProps) {
  return (
    <ConversationListRoot aria-label={CONVERSATIONS_TEXT.listLabel} $hiddenOnMobile={Boolean(selectedId)}>
      {conversations.map((conversation) => (
        <ConversationListItem
          key={conversation.id}
          conversation={conversation}
          guestName={guestNames[conversation.uid] ?? ADMIN_TEXT.loading}
          selected={conversation.id === selectedId}
          onSelect={() => onSelect(conversation.id)}
        />
      ))}
    </ConversationListRoot>
  );
}
