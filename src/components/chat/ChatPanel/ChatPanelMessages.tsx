"use client";

import { useEffect, useRef } from "react";
import { MessageAttachments } from "@/components/shared/MessageAttachments";
import { CHAT_TEXT } from "@/content/chat";
import { formatShortDateTime } from "@/utils/format";
import {
  ChannelTag,
  DemoBanner,
  GreetingBubble,
  MessageBubble,
  MessageGroup,
  MessageTimestamp,
  MessagesViewport,
  TypingIndicator,
} from "./ChatPanel.styles";
import type { ChatPanelMessagesProps } from "./ChatPanel.types";

export function ChatPanelMessages({ firstName, messages, typing }: ChatPanelMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  return (
    <MessagesViewport aria-live="polite">
      <DemoBanner>{CHAT_TEXT.demoNote}</DemoBanner>
      <GreetingBubble>
        {CHAT_TEXT.greetingStart}
        {firstName ? ` ${firstName}` : ""}
        {CHAT_TEXT.greetingBody}
      </GreetingBubble>
      {messages.map((message) => {
        const isUser = message.role === "user";
        const timestamp = formatShortDateTime(message.createdAt, "");

        return (
          <MessageGroup key={message.id} $isUser={isUser}>
            <MessageBubble $isUser={isUser}>
              {message.channel ? <ChannelTag>{CHAT_TEXT.viaWhatsApp}</ChannelTag> : null}
              {message.voice ? null : message.text}
              <MessageAttachments
                payment={message.payment}
                document={message.document}
                review={message.review}
                images={message.images}
                voice={message.voice}
              />
            </MessageBubble>
            {timestamp ? <MessageTimestamp $isUser={isUser}>{timestamp}</MessageTimestamp> : null}
          </MessageGroup>
        );
      })}
      {typing ? <TypingIndicator>{CHAT_TEXT.typing}…</TypingIndicator> : null}
      <div ref={bottomRef} aria-hidden="true" />
    </MessagesViewport>
  );
}
