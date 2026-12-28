import type { QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import type { CleaningAssignmentData } from "@/types/admin";
import { Model } from "./Model";

/** The staff member an admin picked to clean a room next (document id = room id). Written only by the server. */
export class CleaningAssignment extends Model<CleaningAssignmentData> {
  static collection = "cleaningAssignments";
  static limit: number = COLLECTION_LIMITS.cleaningAssignments;

  readonly data: CleaningAssignmentData;

  constructor(data: CleaningAssignmentData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): CleaningAssignment {
    return new CleaningAssignment({ id: snapshot.id, uid: snapshot.get("uid"), name: snapshot.get("name") });
  }

  toData(): CleaningAssignmentData {
    return this.data;
  }
}
