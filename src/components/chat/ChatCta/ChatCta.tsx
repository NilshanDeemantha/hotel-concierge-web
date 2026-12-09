"use client";

import Link from "next/link";
import { useChat } from "@/components/chat/ChatContext";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import type { ChatCtaProps } from "./ChatCta.types";

const chatIcon = <Icon name="chat" />;

/** Opens the concierge chat panel when signed in (with optional draft prompt), or routes to login when signed out. */
export function ChatCta({ className, prompt, hideIcon = false, onActivate, children }: ChatCtaProps) {
  const { user, setOpen, setDraft, openWithPrompt } = useChat();

  if (user) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onActivate?.();
          if (prompt) openWithPrompt(prompt);
          else setOpen(true);
        }}
      >
        {hideIcon ? null : chatIcon}
        {children}
      </button>
    );
  }

  return (
    <Link
      href={ROUTES.login}
      className={className}
      onClick={() => {
        onActivate?.();
        if (prompt) setDraft(prompt);
      }}
    >
      {hideIcon ? null : chatIcon}
      {children}
    </Link>
  );
}
