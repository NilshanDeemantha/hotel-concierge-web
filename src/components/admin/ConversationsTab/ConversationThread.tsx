import { LoadError } from "@/components/admin/LoadError";
import { MessageAttachments } from "@/components/shared/MessageAttachments";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { formatDateTime } from "@/utils/format";
import {
  BubbleWrapper,
  ChooseThreadNotice,
  ThreadBackButton,
  ThreadBubble,
  ThreadHeader,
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

  return (
    <ThreadSection $visible={hasSelection}>
      {!hasSelection ? <ChooseThreadNotice>{CONVERSATIONS_TEXT.choose}</ChooseThreadNotice> : null}

      {hasSelection ? (
        <ThreadHeader>
          <ThreadBackButton type="button" aria-label={CONVERSATIONS_TEXT.back} onClick={onBack}>
            ←
          </ThreadBackButton>
          {guestName ?? ADMIN_TEXT.loading}
        </ThreadHeader>
      ) : null}

      {conversation?.needsAdmin ? (
        <EscalationBanner
          reason={conversation.escalationReason}
          handingBack={handingBack}
          onHandBack={onHandBack}
        />
      ) : null}

      <ThreadMessages>
        {thread.loading ? <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice> : null}
        <LoadError message={thread.error} onRetry={thread.retry} />
        {thread.data?.length === 0 ? <StatusNotice>{CONVERSATIONS_TEXT.emptyThread}</StatusNotice> : null}

        {thread.data?.map((message) => {
          const tone = message.isGuest ? "guest" : message.isStaff ? "staff" : "assistant";

          return (
            <BubbleWrapper key={message.id} $fromGuest={message.isGuest}>
              <ThreadBubble title={`${message.roleLabel} · ${formatDateTime(message.createdAt)}`} $tone={tone}>
                {message.content}
                <MessageAttachments
                  payment={message.payment}
                  document={message.document}
                  images={message.images}
                  readOnlyPayment
                />
              </ThreadBubble>
            </BubbleWrapper>
          );
        })}
      </ThreadMessages>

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
