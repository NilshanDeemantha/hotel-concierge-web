import { LoadError } from "@/components/admin/LoadError";
import { MessageAttachments } from "@/components/shared/MessageAttachments";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { formatShortDateTime } from "@/utils/format";
import {
  BubbleCaption,
  BubbleWrapper,
  EmptyThreadIcon,
  EmptyThreadShell,
  EmptyThreadText,
  ThreadBackButton,
  ThreadBubble,
  ThreadGuestAvatar,
  ThreadGuestName,
  ThreadGuestSub,
  ThreadHeader,
  ThreadHeaderLeft,
  ThreadMessages,
  ThreadSection,
} from "./ConversationsTab.styles";
import type { ConversationThreadProps } from "./ConversationsTab.types";
import { EscalationBanner } from "./EscalationBanner";
import { StaffReplyComposer } from "./StaffReplyComposer";

export function ConversationThread({
  conversation,
  guestName,
  thread,
  draft,
  sending,
  handingBack,
  onBack,
  onDraftChange,
  onSend,
  onHandBack,
}: ConversationThreadProps) {
  const hasSelection = Boolean(conversation);
  const displayName = guestName ?? ADMIN_TEXT.loading;

  return (
    <ThreadSection $visible={hasSelection}>
      {!hasSelection ? (
        <EmptyThreadShell>
          <EmptyThreadIcon aria-hidden="true">
            <Icon name="chat" size={26} strokeWidth={1.9} />
          </EmptyThreadIcon>
          <EmptyThreadText>{CONVERSATIONS_TEXT.choose}</EmptyThreadText>
        </EmptyThreadShell>
      ) : null}

      {hasSelection && conversation ? (
        <ThreadHeader>
          <ThreadHeaderLeft>
            <ThreadBackButton type="button" aria-label={CONVERSATIONS_TEXT.back} onClick={onBack}>
              <Icon name="arrowLeft" size={18} strokeWidth={2.2} />
            </ThreadBackButton>
            <ThreadGuestAvatar aria-hidden="true">{displayName[0] ?? "?"}</ThreadGuestAvatar>
            <div className="min-w-0">
              <ThreadGuestName>{displayName}</ThreadGuestName>
              <ThreadGuestSub>{conversation.messageLabel}</ThreadGuestSub>
            </div>
          </ThreadHeaderLeft>
          <Badge variant={conversation.needsAdmin ? "danger" : "brand"} size="xs">
            {conversation.needsAdmin ? CONVERSATIONS_TEXT.needsReply : CONVERSATIONS_TEXT.xeniaActive}
          </Badge>
        </ThreadHeader>
      ) : null}

      {conversation?.needsAdmin ? (
        <EscalationBanner
          reason={conversation.escalationReason}
          handingBack={handingBack}
          onHandBack={onHandBack}
        />
      ) : null}

      {hasSelection ? (
        <ThreadMessages>
          {thread.loading ? <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice> : null}
          <LoadError message={thread.error} onRetry={thread.retry} />
          {thread.data?.length === 0 ? <StatusNotice>{CONVERSATIONS_TEXT.emptyThread}</StatusNotice> : null}

          {thread.data?.map((message) => {
            const tone = message.isGuest ? "guest" : message.isStaff ? "staff" : "assistant";

            return (
              <BubbleWrapper key={message.id} $fromGuest={message.isGuest}>
                <BubbleCaption $fromGuest={message.isGuest}>
                  {tone === "assistant" ? <Icon name="sparkles" size={11} strokeWidth={2.2} className="text-brand" /> : null}
                  <span>{message.roleLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatShortDateTime(message.createdAt)}</span>
                </BubbleCaption>
                <ThreadBubble $tone={tone}>
                  {message.content}
                  <MessageAttachments
                    payment={message.payment}
                    document={message.document}
                    review={message.review}
                    images={message.images}
                    readOnlyPayment
                    readOnlyReview
                  />
                </ThreadBubble>
              </BubbleWrapper>
            );
          })}
        </ThreadMessages>
      ) : null}

      {hasSelection ? (
        <StaffReplyComposer
          draft={draft}
          sending={sending}
          onDraftChange={onDraftChange}
          onSubmit={onSend}
        />
      ) : null}
    </ThreadSection>
  );
}
