import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { formatShortDateTime } from "@/utils/format";
import {
  ArchivedBadge,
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
  WhatsAppBadge,
} from "./ConversationsTab.styles";
import type { ConversationListItemProps } from "./ConversationsTab.types";

export function ConversationListItem({
  conversation,
  guestName,
  selected,
  onSelect,
}: ConversationListItemProps) {
  const showNeedsReply = !conversation.archived && conversation.needsAdmin;

  return (
    <li>
      <ListItemButton type="button" aria-pressed={selected} $selected={selected} onClick={onSelect}>
        <ListItemAvatarWrap aria-hidden="true">
          <ListItemAvatar>{guestName[0] ?? "?"}</ListItemAvatar>
          {showNeedsReply ? <ListItemAlertDot /> : null}
        </ListItemAvatarWrap>
        <ListItemMeta>
          <ListItemTopRow>
            <ListItemName>{guestName}</ListItemName>
            {conversation.whatsapp ? (
              <WhatsAppBadge variant="ok" size="xs">
                {CONVERSATIONS_TEXT.whatsapp}
              </WhatsAppBadge>
            ) : null}
            {conversation.archived ? (
              <ArchivedBadge variant="muted" size="xs">
                {CONVERSATIONS_TEXT.archivedBadge}
              </ArchivedBadge>
            ) : showNeedsReply ? (
              <NeedsReplyBadge variant="danger" size="xs">
                {CONVERSATIONS_TEXT.needsReply}
              </NeedsReplyBadge>
            ) : null}
          </ListItemTopRow>
          <ListItemSubtext>
            {conversation.messageLabel} · {formatShortDateTime(conversation.updatedAt)}
          </ListItemSubtext>
          {showNeedsReply && conversation.escalationReason ? (
            <ListItemReason>{conversation.escalationReason}</ListItemReason>
          ) : null}
        </ListItemMeta>
      </ListItemButton>
    </li>
  );
}
