import { AdminSearchInput } from "@/components/admin/AdminPrimitives";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { ConversationListItem } from "./ConversationListItem";
import {
  ConversationListRoot,
  ListColumn,
  ListEmptyNote,
  ListFilterButton,
  ListFilterRow,
  ListToolbar,
} from "./ConversationsTab.styles";
import type { ConversationListProps } from "./ConversationsTab.types";

export function ConversationList({
  conversations,
  guestNames,
  selectedId,
  filter,
  waitingCount,
  totalCount,
  search,
  onFilterChange,
  onSearchChange,
  onSelect,
}: ConversationListProps) {
  return (
    <ListColumn $hiddenOnMobile={Boolean(selectedId)}>
      <ListToolbar>
        <AdminSearchInput
          value={search}
          placeholder={CONVERSATIONS_TEXT.searchPlaceholder}
          ariaLabel={CONVERSATIONS_TEXT.searchLabel}
          onChange={onSearchChange}
          className="h-10 @3xl:w-full"
        />
        <ListFilterRow role="group" aria-label={CONVERSATIONS_TEXT.listLabel}>
          <ListFilterButton
            type="button"
            aria-pressed={filter === "all"}
            $active={filter === "all"}
            onClick={() => onFilterChange("all")}
          >
            <span>{CONVERSATIONS_TEXT.filterAll}</span>
            <span className="tabular-nums opacity-80">({totalCount})</span>
          </ListFilterButton>
          <ListFilterButton
            type="button"
            aria-pressed={filter === "waiting"}
            $active={filter === "waiting"}
            onClick={() => onFilterChange("waiting")}
          >
            <span>{CONVERSATIONS_TEXT.filterWaiting}</span>
            <span className="tabular-nums opacity-80">({waitingCount})</span>
          </ListFilterButton>
        </ListFilterRow>
      </ListToolbar>

      <ConversationListRoot aria-label={CONVERSATIONS_TEXT.listLabel}>
        {conversations.length === 0 ? (
          <ListEmptyNote>{CONVERSATIONS_TEXT.emptyFiltered}</ListEmptyNote>
        ) : (
          conversations.map((conversation) => (
            <ConversationListItem
              key={conversation.id}
              conversation={conversation}
              guestName={guestNames[conversation.uid] ?? ADMIN_TEXT.loading}
              selected={conversation.id === selectedId}
              onSelect={() => onSelect(conversation.id)}
            />
          ))
        )}
      </ConversationListRoot>
    </ListColumn>
  );
}
