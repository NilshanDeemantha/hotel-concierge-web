import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { formatShortDateTime } from "@/utils/format";
import {
  ListItemAlertDot,
  ListItemAvatar,
  ListItemAvatarWrap,
  ListItemButton,
  ListItemMeta,
  ListItemName,
  ListItemReason,
  ListItemSubtext,
  ListItemTopRow,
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
        <ListItemAvatarWrap aria-hidden="true">
          <ListItemAvatar>{guestName[0] ?? "?"}</ListItemAvatar>
          {conversation.needsAdmin ? <ListItemAlertDot /> : null}
        </ListItemAvatarWrap>
        <ListItemMeta>
          <ListItemTopRow>
            <ListItemName>{guestName}</ListItemName>
            {conversation.needsAdmin ? (
              <NeedsReplyBadge variant="danger" size="xs">
                {CONVERSATIONS_TEXT.needsReply}
              </NeedsReplyBadge>
            ) : null}
          </ListItemTopRow>
          <ListItemSubtext>
            {conversation.messageLabel} · {formatShortDateTime(conversation.updatedAt)}
          </ListItemSubtext>
          {conversation.needsAdmin && conversation.escalationReason ? (
            <ListItemReason>{conversation.escalationReason}</ListItemReason>
          ) : null}
        </ListItemMeta>
      </ListItemButton>
    </li>
  );
}
