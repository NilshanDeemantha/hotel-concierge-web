"use client";

import type { FormEvent } from "react";
import { useChat } from "@/components/chat/ChatContext";
import { Icon } from "@/components/ui/Icon";
import { CHAT_LIMITS } from "@/constants/domain";
import { CHAT_TEXT } from "@/content/chat";
import {
  ComposerDisclaimer,
  ComposerForm,
  ComposerInput,
  ComposerSendButton,
  ComposerWrapper,
} from "./ChatPanel.styles";
import type { ChatPanelComposerProps } from "./ChatPanel.types";

export function ChatPanelComposer({ sending, onSend }: ChatPanelComposerProps) {
  const { draft, setDraft } = useChat();
  const empty = !draft.trim();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (empty || sending) return;
    if (await onSend(draft.trim())) setDraft("");
  }

  return (
    <ComposerWrapper>
      <ComposerForm onSubmit={handleSubmit}>
        <ComposerInput
          type="text"
          aria-label={CHAT_TEXT.messageLabel}
          placeholder={CHAT_TEXT.messagePlaceholder}
          value={draft}
          maxLength={CHAT_LIMITS.maxMessageChars}
          onChange={(event) => setDraft(event.target.value)}
        />
        <ComposerSendButton type="submit" aria-label={CHAT_TEXT.send} disabled={empty || sending}>
          <Icon name="arrowRight" />
        </ComposerSendButton>
      </ComposerForm>
      <ComposerDisclaimer>{CHAT_TEXT.disclaimer}</ComposerDisclaimer>
    </ComposerWrapper>
  );
}
