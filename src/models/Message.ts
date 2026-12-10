import { where, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import type { MessageData } from "@/types/admin";
import type { ChatChannel, ChatDocument, ChatPayment, ChatReview } from "@/types/chat";
import { channelOf, documentOf, paymentOf, photosOf, reviewOf } from "@/utils/chat-media";
import { Model } from "./Model";

/** One message in a conversation (guest, Xenia, or staff). Written by the server only. */
export class Message extends Model<MessageData> {
  static collection = "messages";
  static limit: number = COLLECTION_LIMITS.messages;

  readonly role: string;
  readonly channel?: ChatChannel;
  readonly content: string;
  readonly createdAt: Date | null;
  readonly images: string[];
  readonly payment?: ChatPayment;
  readonly document?: ChatDocument;
  readonly review?: ChatReview;

  constructor(data: MessageData) {
    super(data);
    this.role = data.role;
    this.channel = data.channel;
    this.content = data.content;
    this.createdAt = data.createdAt;
    this.images = data.images;
    this.payment = data.payment;
    this.document = data.document;
    this.review = data.review;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Message {
    return new Message({
      id: snapshot.id,
      role: snapshot.get("role"),
      channel: channelOf(snapshot.get("channel")),
      content: snapshot.get("content"),
      createdAt: Model.toDate(snapshot.get("createdAt")),
      images: photosOf(snapshot.get("images")),
      payment: paymentOf(snapshot.get("payment")),
      document: documentOf(snapshot.get("document")),
      review: reviewOf(snapshot.get("review")),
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
    const { id, role, channel, content, createdAt, images, payment, document, review } = this;
    return { id, role, channel, content, createdAt, images, payment, document, review };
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
