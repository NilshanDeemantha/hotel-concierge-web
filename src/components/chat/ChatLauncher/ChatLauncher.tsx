"use client";

import { useChat } from "@/components/chat/ChatContext";
import { CHAT_TEXT } from "@/content/chat";
import { LauncherButton, ScreenReaderText } from "./ChatLauncher.styles";

export function ChatLauncher() {
  const { user } = useChat();
  // Nothing while the login state is still loading, so the button never changes meaning mid-click.
  if (user === undefined) return null;
  return (
    <LauncherButton>
      <ScreenReaderText>{user ? CHAT_TEXT.openChat : CHAT_TEXT.loginToChat}</ScreenReaderText>
    </LauncherButton>
  );
}
