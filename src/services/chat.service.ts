import { collection, limit, onSnapshot, orderBy, query, Timestamp, where, type Unsubscribe } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { db } from "@/lib/firebase";
import type { ChatMessage, ChatMessageRole } from "@/types/chat";
import { channelOf, documentOf, paymentOf, photosOf, reviewOf, voiceOf } from "@/utils/chat-media";
import { authenticatedPost } from "./http.service";
import { uploadVoiceNote } from "./storage.service";

/** Posts a guest chat message to the server, which persists it and queues Xenia's reply. */
export async function sendGuestMessage(text: string): Promise<void> {
  await authenticatedPost("send_message", { text });
}

/** Uploads a guest's recorded voice note, then posts it so the server transcribes it and queues Xenia's reply. */
export async function sendGuestVoiceNote(uid: string, audio: Blob): Promise<void> {
  await authenticatedPost("send_message", { voiceUrl: await uploadVoiceNote(uid, audio) });
}

/** Subscribes to live chat messages belonging to a guest user (ordered oldest to newest). */
export function subscribeToGuestMessages(
  uid: string,
  onMessages: (messages: ChatMessage[]) => void,
  onError: (error: unknown) => void,
): Unsubscribe {
  const messagesQuery = query(
    collection(db, "messages"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc"),
    limit(COLLECTION_LIMITS.guestChatHistory),
  );

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages: ChatMessage[] = snapshot.docs
        .map((docSnap) => {
          const rawCreatedAt = docSnap.get("createdAt");
          return {
            id: docSnap.id,
            role: docSnap.get("role") as ChatMessageRole,
            channel: channelOf(docSnap.get("channel")),
            text: docSnap.get("content") as string,
            createdAt: rawCreatedAt instanceof Timestamp ? rawCreatedAt.toDate() : null,
            images: photosOf(docSnap.get("images")),
            payment: paymentOf(docSnap.get("payment")),
            document: documentOf(docSnap.get("document")),
            review: reviewOf(docSnap.get("review")),
            voice: voiceOf(docSnap.get("voice")),
          };
        })
        .reverse();
      onMessages(messages);
    },
    onError,
  );
}

/** Subscribes to Xenia's live typing indicator on the guest's conversation document. */
export function subscribeToGuestTyping(
  uid: string,
  onTypingChange: (typing: boolean) => void,
  onError: (error: unknown) => void,
): Unsubscribe {
  const conversationQuery = query(collection(db, "conversations"), where("uid", "==", uid), limit(1));
  return onSnapshot(
    conversationQuery,
    (snapshot) => onTypingChange(Boolean(snapshot.docs[0]?.get("typing"))),
    onError,
  );
}
