import { where, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import type { MessageData } from "@/types/admin";
import type { ChatDocument, ChatPayment } from "@/types/chat";
import { documentOf, paymentOf, photosOf } from "@/utils/chat-media";
import { Model } from "./Model";

/** One message in a conversation (guest, Xenia, or staff). Written by the server only. */
export class Message extends Model<MessageData> {
  static collection = "messages";
  static limit: number = COLLECTION_LIMITS.messages;

  readonly role: string;
  readonly content: string;
  readonly createdAt: Date | null;
  readonly images: string[];
  readonly payment?: ChatPayment;
  readonly document?: ChatDocument;

  constructor(data: MessageData) {
    super(data);
    this.role = data.role;
    this.content = data.content;
    this.createdAt = data.createdAt;
    this.images = data.images;
    this.payment = data.payment;
    this.document = data.document;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Message {
    return new Message({
      id: snapshot.id,
      role: snapshot.get("role"),
      content: snapshot.get("content"),
      createdAt: Model.toDate(snapshot.get("createdAt")),
      images: photosOf(snapshot.get("images")),
      payment: paymentOf(snapshot.get("payment")),
      document: documentOf(snapshot.get("document")),
    });
  }

  static ofConversationQuery(conversationId: string) {
    return this.listQuery(where("conversationId", "==", conversationId));
  }

  /** Oldest first; messages still awaiting a server timestamp sort last. */
  static oldestFirst(a: Message, b: Message): number {
    return (a.createdAt?.getTime() ?? Infinity) - (b.createdAt?.getTime() ?? Infinity);
  }

  toData(): MessageData {
    const { id, role, content, createdAt, images, payment, document } = this;
    return { id, role, content, createdAt, images, payment, document };
  }

  get isGuest(): boolean {
    return this.role === "user";
  }

  get isStaff(): boolean {
    return this.role === "staff";
  }

  get roleLabel(): string {
    return CONVERSATIONS_TEXT.roles[this.role] ?? this.role;
  }
}
