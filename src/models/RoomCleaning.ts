import { orderBy, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import type { RoomCleaningData } from "@/types/admin";
import { Model } from "./Model";

/** One cleaned room (ticked checklist and video) sent in by room service. Written only by the server. */
export class RoomCleaning extends Model<RoomCleaningData> {
  static collection = "roomCleanings";
  static limit: number = COLLECTION_LIMITS.roomCleanings;

  readonly data: RoomCleaningData;

  constructor(data: RoomCleaningData) {
    super(data);
    this.data = data;
  }

  static recentQuery() {
    return RoomCleaning.listQuery(orderBy("submittedAt", "desc"));
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): RoomCleaning {
    return new RoomCleaning({
      id: snapshot.id,
      roomId: snapshot.get("roomId"),
      roomNumber: snapshot.get("roomNumber"),
      roomName: snapshot.get("roomName"),
      checklist: snapshot.get("checklist"),
      videoPath: snapshot.get("videoPath"),
      durationSeconds: snapshot.get("durationSeconds"),
      status: snapshot.get("status"),
      submittedByName: snapshot.get("submittedByName"),
      submittedAt: Model.toDate(snapshot.get("submittedAt")),
      // Set only once an admin has checked it.
      reviewNote: snapshot.get("reviewNote") ?? "",
      reviewedByName: snapshot.get("reviewedByName") ?? "",
      reviewedAt: Model.toDate(snapshot.get("reviewedAt")),
    });
  }

  toData(): RoomCleaningData {
    return this.data;
  }
}
