import type { User } from "firebase/auth";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  sendGuestMessage,
  sendGuestVoiceNote,
  subscribeToGuestMessages,
  subscribeToGuestTyping,
} from "@/services/chat.service";
import type { ChatMessage } from "@/types/chat";
import { getErrorMessage } from "@/utils/errors";

/**
 * Live guest concierge conversation: subscribes to Firestore messages and typing status,
 * and exposes `send` / `sendVoice` handlers that post through the server API.
 */
export function useChatMessages(user: User) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleError = (error: unknown) => toast.error(getErrorMessage(error));
    const stopMessages = subscribeToGuestMessages(user.uid, setMessages, handleError);
    const stopConversation = subscribeToGuestTyping(user.uid, setTyping, handleError);

    return () => {
      stopMessages();
      stopConversation();
    };
  }, [user.uid]);

  /** Resolves to true when persisted so the composer knows to clear its input. */
  const send = useCallback(async (text: string): Promise<boolean> => {
    setSending(true);
    try {
      await sendGuestMessage(text);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    } finally {
      setSending(false);
    }
  }, []);

  const sendVoice = useCallback(
    async (audio: Blob): Promise<void> => {
      setSending(true);
      try {
        await sendGuestVoiceNote(user.uid, audio);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setSending(false);
      }
    },
    [user.uid],
  );

  return { messages, typing, sending, send, sendVoice };
}
