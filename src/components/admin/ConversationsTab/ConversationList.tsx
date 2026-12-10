import { AdminSearchInput } from "@/components/admin/AdminPrimitives";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { ConversationListItem } from "./ConversationListItem";
import {
  ConversationListRoot,
  ListColumn,
  ListEmptyNote,
  ListSearchWrap,
  ListTabBar,
  ListTabButton,
  ListTabCount,
  ListToolbar,
} from "./ConversationsTab.styles";
import type { ConversationFilter, ConversationListProps } from "./ConversationsTab.types";

const FILTER_OPTIONS: ReadonlyArray<{ value: ConversationFilter; label: string }> = [
  { value: "needs_reply", label: CONVERSATIONS_TEXT.filterNeedsReply },
  { value: "active", label: CONVERSATIONS_TEXT.filterActive },
  { value: "all", label: CONVERSATIONS_TEXT.filterAll },
  { value: "archive", label: CONVERSATIONS_TEXT.filterArchive },
];

export function ConversationList({
  conversations,
  guestNames,
  selectedId,
  filter,
  counts,
  search,
  onFilterChange,
  onSearchChange,
  onSelect,
}: ConversationListProps) {
  return (
    <ListColumn $hiddenOnMobile={Boolean(selectedId)}>
      <ListToolbar>
        <ListSearchWrap>
          <AdminSearchInput
            value={search}
            placeholder={CONVERSATIONS_TEXT.searchPlaceholder}
            ariaLabel={CONVERSATIONS_TEXT.searchLabel}
            onChange={onSearchChange}
            className="h-10 @3xl:w-full"
          />
        </ListSearchWrap>
        <ListTabBar role="tablist" aria-label={CONVERSATIONS_TEXT.filterLabel}>
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.value;
            const count = counts[option.value];
            return (
              <ListTabButton
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                $active={active}
                onClick={() => onFilterChange(option.value)}
              >
                <span>{option.label}</span>
                <ListTabCount $active={active} $alert={option.value === "needs_reply" && count > 0}>
                  {count}
                </ListTabCount>
              </ListTabButton>
            );
          })}
        </ListTabBar>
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
