import { orderBy, where, type QueryDocumentSnapshot } from "firebase/firestore";
import { CONVERSATIONS_TEXT } from "@/content/admin";
import { adminPost } from "@/lib/admin-api";
import { MODEL_CONFIG } from "./config";
import { Model } from "./Model";

export type ConversationData = {
  id: string;
  uid: string;
  messageCount: number;
  updatedAt: Date | null;
  /** Xenia could not answer, so a person has to reply. She stays quiet in it until they do. */
  needsAdmin: boolean;
  /** What the guest wants, in the words of Xenia, for the person who replies. */
  escalationReason: string;
  escalatedAt: Date | null;
};

/** One guest's chat with Xenia. The server writes it; staff can only read it and reply. */
export class Conversation extends Model<ConversationData> {
  static collection = "conversations";
  static limit: number = MODEL_CONFIG.limits.conversations;

  readonly uid: string;
  readonly messageCount: number;
  readonly updatedAt: Date | null;
  readonly needsAdmin: boolean;
  readonly escalationReason: string;
  readonly escalatedAt: Date | null;

  constructor(data: ConversationData) {
    super(data);
    this.uid = data.uid;
    this.messageCount = data.messageCount;
    this.updatedAt = data.updatedAt;
    this.needsAdmin = data.needsAdmin;
    this.escalationReason = data.escalationReason;
    this.escalatedAt = data.escalatedAt;
  }

  static fromSnapshot(d: QueryDocumentSnapshot) {
    return new Conversation({
      id: d.id,
      uid: d.get("uid"),
      messageCount: d.get("messageCount") ?? 0,
      updatedAt: Model.toDate(d.get("updatedAt")),
      needsAdmin: d.get("needsAdmin") === true,
      escalationReason: d.get("escalationReason") ?? "",
      escalatedAt: Model.toDate(d.get("escalatedAt")),
    });
  }

  /** The most recent first. */
  static recentQuery() {
    return this.listQuery(orderBy("updatedAt", "desc"));
  }

  /** The conversations waiting for a person. */
  static needingAdminQuery() {
    return this.listQuery(where("needsAdmin", "==", true));
  }

  /** Waiting conversations first, the one waiting longest on top; the rest keep their order (most recent first). */
  static needsAdminFirst(a: Conversation, b: Conversation) {
    if (a.needsAdmin !== b.needsAdmin) return a.needsAdmin ? -1 : 1;
    return a.needsAdmin ? (a.escalatedAt?.getTime() ?? 0) - (b.escalatedAt?.getTime() ?? 0) : 0;
  }

  toData(): ConversationData {
    const { id, uid, messageCount, updatedAt, needsAdmin, escalationReason, escalatedAt } = this;
    return { id, uid, messageCount, updatedAt, needsAdmin, escalationReason, escalatedAt };
  }

  get messageLabel() {
    return CONVERSATIONS_TEXT.messages(this.messageCount);
  }

  /** Posts a staff message into this conversation. Throws a ServerError. */
  async sendStaffMessage(text: string) {
    await adminPost("admin_send_message", { conversationId: this.id, text });
  }

  /** Gives the conversation back to Xenia without a reply. Throws a ServerError. */
  async handBack() {
    await adminPost("admin_hand_back", { conversationId: this.id });
  }
}
