import { MessageAttachments } from "@/components/shared/MessageAttachments";
import { CHAT_TEXT } from "@/content/chat";
import {
  ChannelTag,
  DemoBanner,
  GreetingBubble,
  MessageBubble,
  MessagesViewport,
  TypingIndicator,
} from "./ChatPanel.styles";
import type { ChatPanelMessagesProps } from "./ChatPanel.types";

export function ChatPanelMessages({ firstName, messages, typing }: ChatPanelMessagesProps) {
  return (
    <MessagesViewport aria-live="polite">
      <DemoBanner>{CHAT_TEXT.demoNote}</DemoBanner>
      <GreetingBubble>
        {CHAT_TEXT.greetingStart}
        {firstName ? ` ${firstName}` : ""}
        {CHAT_TEXT.greetingBody}
      </GreetingBubble>
      {messages.map((message) => (
        <MessageBubble key={message.id} $isUser={message.role === "user"}>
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
      ))}
      {typing ? <TypingIndicator>{CHAT_TEXT.typing}…</TypingIndicator> : null}
    </MessagesViewport>
  );
}
