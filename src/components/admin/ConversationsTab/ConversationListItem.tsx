import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { formatDateTime } from "@/utils/format";
import {
  ListItemAvatar,
  ListItemButton,
  ListItemMeta,
  ListItemName,
  ListItemReason,
  ListItemSubtext,
  NeedsReplyBadge,
} from "./ConversationsTab.styles";
import type { ConversationListItemProps } from "./ConversationsTab.types";

export function ConversationListItem({
  conversation,
  guestName,
  selected,
  onSelect,
}: ConversationListItemProps) {
  return (
    <li>
      <ListItemButton type="button" aria-pressed={selected} $selected={selected} onClick={onSelect}>
        <ListItemAvatar aria-hidden="true">{guestName[0]}</ListItemAvatar>
        <ListItemMeta>
          <ListItemName>{guestName}</ListItemName>
          <ListItemSubtext>
            {conversation.messageLabel} · {formatDateTime(conversation.updatedAt)}
          </ListItemSubtext>
          {conversation.needsAdmin ? <ListItemReason>{conversation.escalationReason}</ListItemReason> : null}
        </ListItemMeta>
        {conversation.needsAdmin ? (
          <NeedsReplyBadge variant="danger" size="xs">
            {CONVERSATIONS_TEXT.needsReply}
          </NeedsReplyBadge>
        ) : null}
      </ListItemButton>
    </li>
  );
}
