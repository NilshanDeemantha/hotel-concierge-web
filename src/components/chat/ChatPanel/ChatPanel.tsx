"use client";

import { CHAT_TEXT } from "@/content/chat";
import { PanelAside } from "./ChatPanel.styles";
import type { ChatPanelProps } from "./ChatPanel.types";
import { ChatPanelComposer } from "./ChatPanelComposer";
import { ChatPanelHeader } from "./ChatPanelHeader";
import { ChatPanelMessages } from "./ChatPanelMessages";
import { useChatMessages } from "./useChatMessages";

export function ChatPanel({ user, onClose }: ChatPanelProps) {
  const firstName = user.displayName?.split(" ")[0];
  const { messages, typing, sending, send, sendVoice } = useChatMessages(user);

  return (
    <PanelAside aria-label={CHAT_TEXT.panelLabel}>
      <ChatPanelHeader onClose={onClose} />
      <ChatPanelMessages firstName={firstName} messages={messages} typing={typing} />
      <ChatPanelComposer sending={sending} onSend={send} onSendVoice={sendVoice} />
    </PanelAside>
  );
}
