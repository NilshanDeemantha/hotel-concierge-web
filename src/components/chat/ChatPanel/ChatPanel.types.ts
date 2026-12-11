import type { User } from "firebase/auth";
import type { ChatMessage } from "@/types/chat";

export type { ChatDocument, ChatMessage, ChatPayment } from "@/types/chat";

export type ChatPanelProps = { user: User; onClose: () => void };
export type ChatPanelHeaderProps = { onClose: () => void };
export type ChatPanelMessagesProps = { firstName?: string; messages: ChatMessage[]; typing: boolean };
export type ChatPanelComposerProps = {
  sending: boolean;
  onSend: (text: string) => Promise<boolean>;
  onSendVoice: (audio: Blob) => Promise<void>;
};
