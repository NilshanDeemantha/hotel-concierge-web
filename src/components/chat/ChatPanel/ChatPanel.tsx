"use client";

import { useEffect } from "react";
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

  // Lock background page scroll when the chat drawer is fullscreen on mobile (< lg).
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    const syncLock = () => {
      if (media.matches) {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      } else {
        document.documentElement.style.overflow = previousHtmlOverflow;
        document.body.style.overflow = previousBodyOverflow;
      }
    };

    syncLock();
    media.addEventListener("change", syncLock);
    return () => {
      media.removeEventListener("change", syncLock);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  return (
    <PanelAside aria-label={CHAT_TEXT.panelLabel}>
      <ChatPanelHeader onClose={onClose} />
      <ChatPanelMessages firstName={firstName} messages={messages} typing={typing} />
      <ChatPanelComposer sending={sending} onSend={send} onSendVoice={sendVoice} />
    </PanelAside>
  );
}
