import { orderBy, where, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { handBackConversation, sendStaffMessage, setConversationArchived } from "@/services/admin.service";
import type { ConversationData } from "@/types/admin";
import { Model } from "./Model";

/** One guest's chat with Xenia. Server-managed; staff can read, reply, and hand back. */
export class Conversation extends Model<ConversationData> {
  static collection = "conversations";
  static limit: number = COLLECTION_LIMITS.conversations;

  readonly uid: string;
  readonly messageCount: number;
  readonly updatedAt: Date | null;
  readonly needsAdmin: boolean;
  readonly escalationReason: string;
  readonly escalatedAt: Date | null;
  readonly archived: boolean;
  readonly archivedAt: Date | null;
  readonly archivedReason: string;
  readonly whatsapp: boolean;

  constructor(data: ConversationData) {
    super(data);
    this.uid = data.uid;
    this.messageCount = data.messageCount;
    this.updatedAt = data.updatedAt;
    this.needsAdmin = data.needsAdmin;
    this.escalationReason = data.escalationReason;
    this.escalatedAt = data.escalatedAt;
    this.archived = data.archived;
    this.archivedAt = data.archivedAt;
    this.archivedReason = data.archivedReason;
    this.whatsapp = data.whatsapp;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Conversation {
    return new Conversation({
      id: snapshot.id,
      uid: snapshot.get("uid"),
      messageCount: snapshot.get("messageCount") ?? 0,
      updatedAt: Model.toDate(snapshot.get("updatedAt")),
      needsAdmin: snapshot.get("needsAdmin") === true,
      escalationReason: snapshot.get("escalationReason") ?? "",
      escalatedAt: Model.toDate(snapshot.get("escalatedAt")),
      archived: snapshot.get("archived") === true,
      archivedAt: Model.toDate(snapshot.get("archivedAt")),
      archivedReason: snapshot.get("archivedReason") ?? "",
      whatsapp: snapshot.get("whatsapp") != null,
    });
  }

  static recentQuery() {
    return this.listQuery(orderBy("updatedAt", "desc"));
  }

  static needingAdminQuery() {
    return this.listQuery(where("needsAdmin", "==", true));
  }

  /** Active conversations first (escalated longest-waiting on top), followed by archived threads. */
  static needsAdminFirst(a: Conversation, b: Conversation): number {
    if (a.archived !== b.archived) return a.archived ? 1 : -1;
    if (a.needsAdmin !== b.needsAdmin) return a.needsAdmin ? -1 : 1;
    return a.needsAdmin ? (a.escalatedAt?.getTime() ?? 0) - (b.escalatedAt?.getTime() ?? 0) : 0;
  }

  toData(): ConversationData {
    const {
      id,
      uid,
      messageCount,
      updatedAt,
      needsAdmin,
      escalationReason,
      escalatedAt,
      archived,
      archivedAt,
      archivedReason,
      whatsapp,
    } = this;
    return {
      id,
      uid,
      messageCount,
      updatedAt,
      needsAdmin,
      escalationReason,
      escalatedAt,
      archived,
      archivedAt,
      archivedReason,
      whatsapp,
    };
  }

  get messageLabel(): string {
    return CONVERSATIONS_TEXT.messages(this.messageCount);
  }

  sendStaffMessage(text: string): Promise<void> {
    return sendStaffMessage(this.id, text);
  }

  handBack(): Promise<void> {
    return handBackConversation(this.id);
  }

  setArchived(archived: boolean): Promise<void> {
    return setConversationArchived(this.id, archived);
  }
}
