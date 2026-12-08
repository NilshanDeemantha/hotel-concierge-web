import type { QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import type { DiningItem, DiningRequestData } from "@/types/admin";
import { Model } from "./Model";

const asString = (value: unknown): string => (typeof value === "string" ? value : "");
const asNumber = (value: unknown): number => (typeof value === "number" ? value : 0);

function parseDiningItem(raw: unknown): DiningItem {
  const item = (raw ?? {}) as Record<string, unknown>;
  return {
    name: asString(item.name),
    course: asString(item.course),
    priceLKR: asNumber(item.priceLKR),
    specialRequest: asString(item.specialRequest),
  };
}

/** One dining request placed through Xenia. Server-managed; staff have read-only access. */
export class DiningRequest extends Model<DiningRequestData> {
  static collection = "diningRequests";
  static limit: number = COLLECTION_LIMITS.diningRequests;

  readonly data: DiningRequestData;

  constructor(data: DiningRequestData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): DiningRequest {
    const rawItems: unknown[] = Array.isArray(snapshot.get("items")) ? snapshot.get("items") : [];
    return new DiningRequest({
      id: snapshot.id,
      reference: asString(snapshot.get("reference")),
      status: asString(snapshot.get("status")),
      guestName: asString(snapshot.get("guestName")),
      roomNumber: asString(snapshot.get("roomNumber")),
      bookingReference: asString(snapshot.get("bookingReference")),
      meal: asString(snapshot.get("meal")),
      service: asString(snapshot.get("service")),
      items: rawItems.map(parseDiningItem),
      totalLKR: asNumber(snapshot.get("totalLKR")),
      createdAt: Model.toDate(snapshot.get("createdAt")),
    });
  }

  /** Open kitchen requests ("requested") first, then newest placed first within each group. */
  static newestFirst(a: DiningRequest, b: DiningRequest): number {
    const groupRank = (request: DiningRequest) => (request.data.status === "requested" ? 0 : 1);
    return (
      groupRank(a) - groupRank(b) ||
      (b.data.createdAt?.getTime() ?? Infinity) - (a.data.createdAt?.getTime() ?? Infinity)
    );
  }

  toData(): DiningRequestData {
    return this.data;
  }
}
