"use client";

import type { FormEvent } from "react";
import { useChat } from "@/components/chat/ChatContext";
import { Icon } from "@/components/ui/Icon";
import { CHAT_LIMITS } from "@/constants/domain";
import { CHAT_TEXT } from "@/content/chat";
import {
  ComposerCancelButton,
  ComposerDisclaimer,
  ComposerForm,
  ComposerInput,
  ComposerRecording,
  ComposerSendButton,
  ComposerWrapper,
} from "./ChatPanel.styles";
import type { ChatPanelComposerProps } from "./ChatPanel.types";
import { useVoiceRecorder } from "./useVoiceRecorder";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function ChatPanelComposer({ sending, onSend, onSendVoice }: ChatPanelComposerProps) {
  const { draft, setDraft } = useChat();
  const empty = !draft.trim();
  const voice = useVoiceRecorder(onSendVoice);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (empty || sending) return;
    if (await onSend(draft.trim())) setDraft("");
  }

  return (
    <ComposerWrapper>
      <ComposerForm onSubmit={handleSubmit}>
        {voice.recording ? (
          <>
            <ComposerCancelButton type="button" aria-label={CHAT_TEXT.cancelVoice} onClick={() => voice.stop(false)}>
              <Icon name="close" />
            </ComposerCancelButton>
            <ComposerRecording role="status">{CHAT_TEXT.recording(clock(voice.seconds))}</ComposerRecording>
            <ComposerSendButton type="button" aria-label={CHAT_TEXT.sendVoice} onClick={() => voice.stop(true)}>
              <Icon name="arrowRight" />
            </ComposerSendButton>
          </>
        ) : (
          <>
            <ComposerInput
              type="text"
              aria-label={CHAT_TEXT.messageLabel}
              placeholder={CHAT_TEXT.messagePlaceholder}
              value={draft}
              maxLength={CHAT_LIMITS.maxMessageChars}
              onChange={(event) => setDraft(event.target.value)}
            />
            {empty ? (
              <ComposerSendButton type="button" aria-label={CHAT_TEXT.recordVoice} disabled={sending} onClick={voice.start}>
                <Icon name="mic" />
              </ComposerSendButton>
            ) : (
              <ComposerSendButton type="submit" aria-label={CHAT_TEXT.send} disabled={sending}>
                <Icon name="arrowRight" />
              </ComposerSendButton>
            )}
          </>
        )}
      </ComposerForm>
      <ComposerDisclaimer>{CHAT_TEXT.disclaimer}</ComposerDisclaimer>
    </ComposerWrapper>
  );
}
