"use client";

import Link from "next/link";
import { useChat } from "@/components/chat/ChatContext";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import type { ChatCtaProps } from "./ChatCta.types";

const chatIcon = <Icon name="chat" />;

/** Opens the concierge chat panel when signed in, or routes to login when signed out. */
export function ChatCta({ className, children }: ChatCtaProps) {
  const { user, setOpen } = useChat();

  if (user) {
    return (
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {chatIcon}
        {children}
      </button>
    );
  }

  return (
    <Link href={ROUTES.login} className={className}>
      {chatIcon}
      {children}
    </Link>
  );
}
