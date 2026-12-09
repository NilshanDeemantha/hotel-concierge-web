"use client";

import { useMemo } from "react";
import { ChatContext } from "@/components/chat/ChatContext";
import { ChatLauncher } from "@/components/chat/ChatLauncher";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { SiteContainer, SiteShift } from "./ChatProvider.styles";
import type { ChatProviderProps } from "./ChatProvider.types";
import { useChatPanelState } from "./useChatPanelState";

/** Provides guest chat state and shifts the public site container beside the desktop chat drawer. */
export function ChatProvider({ children }: ChatProviderProps) {
  const { user, open, setOpen, closePanel, draft, setDraft, openWithPrompt, chatAllowed, showPanel } =
    useChatPanelState();
  const contextValue = useMemo(
    () => ({ user, open, setOpen, draft, setDraft, openWithPrompt }),
    [user, open, setOpen, draft, setDraft, openWithPrompt],
  );

  return (
    <ChatContext.Provider value={contextValue}>
      {/* On desktop the page shifts so the drawer never covers content. The inner container queries remaining width. */}
      <SiteShift $shifted={showPanel}>
        <SiteContainer>{children}</SiteContainer>
      </SiteShift>
      {chatAllowed ? (
        showPanel && user ? (
          <ChatPanel user={user} onClose={closePanel} />
        ) : (
          <ChatLauncher />
        )
      ) : null}
    </ChatContext.Provider>
  );
}
