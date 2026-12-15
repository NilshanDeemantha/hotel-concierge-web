import { doc, runTransaction, serverTimestamp, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { db } from "@/lib/firebase";
import type { DiningItem, DiningRequestData } from "@/types/admin";
import { ServerError } from "@/utils/errors";
import { Model } from "./Model";

const asString = (value: unknown): string => (typeof value === "string" ? value : "");
const asNumber = (value: unknown): number => (typeof value === "number" ? value : 0);

function parseDiningItem(raw: unknown): DiningItem {
  const item = (raw ?? {}) as Record<string, unknown>;
  return {
    name: asString(item.name),
    course: asString(item.course),
    priceLKR: asNumber(item.priceLKR),
    prepMinutes: asNumber(item.prepMinutes),
    specialRequest: asString(item.specialRequest),
  };
}

/** One dining request placed through Xenia. Kitchen staff (restaurant & admin) may advance status forward. */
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
    const rawIncluded = snapshot.get("includedInMealPlan");
    const rawBillable = snapshot.get("billableLKR");
    return new DiningRequest({
      id: snapshot.id,
      reference: asString(snapshot.get("reference")),
      status: asString(snapshot.get("status")),
      guestName: asString(snapshot.get("guestName")),
      roomNumber: asString(snapshot.get("roomNumber")),
      bookingId: asString(snapshot.get("bookingId")),
      bookingReference: asString(snapshot.get("bookingReference")),
      meal: asString(snapshot.get("meal")),
      service: asString(snapshot.get("service")),
      items: rawItems.map(parseDiningItem),
      totalLKR: asNumber(snapshot.get("totalLKR")),
      mealPlan: asString(snapshot.get("mealPlan")),
      includedInMealPlan: typeof rawIncluded === "boolean" ? rawIncluded : null,
      billableLKR: typeof rawBillable === "number" ? rawBillable : null,
      prepMinutes: asNumber(snapshot.get("prepMinutes")),
      changeWindowMinutes: asNumber(snapshot.get("changeWindowMinutes")),
      requestedFor: Model.toDate(snapshot.get("requestedFor")),
      prepStartAt: Model.toDate(snapshot.get("prepStartAt")),
      prepStartedAt: Model.toDate(snapshot.get("prepStartedAt")),
      servedAt: Model.toDate(snapshot.get("servedAt")),
      createdAt: Model.toDate(snapshot.get("createdAt")),
    });
  }

  /**
   * Kitchen priority order:
   * 1) Actively preparing orders (soonest serving time first)
   * 2) Waiting requests (soonest prep start / serving time first)
   * 3) Completed and cancelled orders (newest first)
   */
  static newestFirst(a: DiningRequest, b: DiningRequest): number {
    const rank = (status: string) =>
      status === "preparing" ? 0 : status === "requested" ? 1 : status === "served" ? 2 : 3;
    const rankDiff = rank(a.data.status) - rank(b.data.status);
    if (rankDiff !== 0) return rankDiff;

    if (a.data.status === "preparing") {
      const aDue = a.data.requestedFor?.getTime() ?? a.data.createdAt?.getTime() ?? Infinity;
      const bDue = b.data.requestedFor?.getTime() ?? b.data.createdAt?.getTime() ?? Infinity;
      return aDue - bDue;
    }
    if (a.data.status === "requested") {
      const aStart = a.data.prepStartAt?.getTime() ?? a.data.requestedFor?.getTime() ?? a.data.createdAt?.getTime() ?? Infinity;
      const bStart = b.data.prepStartAt?.getTime() ?? b.data.requestedFor?.getTime() ?? b.data.createdAt?.getTime() ?? Infinity;
      return aStart - bStart;
    }
    return (b.data.createdAt?.getTime() ?? 0) - (a.data.createdAt?.getTime() ?? 0);
  }

  /** Transitions a dining request from `requested` to `preparing` with server timestamps (validated by firestore.rules). */
  static async startPreparing(id: string): Promise<void> {
    const ref = doc(db, DiningRequest.collection, id);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new ServerError("This dining request could not be found.");
      const status = snap.get("status");
      if (status !== "requested") {
        throw new ServerError("This order is no longer waiting to be prepared.");
      }
      tx.update(ref, {
        status: "preparing",
        prepStartedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  }

  /** Transitions a dining request from `preparing` to `served` (completed) with server timestamps. */
  static async markServed(id: string): Promise<void> {
    const ref = doc(db, DiningRequest.collection, id);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new ServerError("This dining request could not be found.");
      const status = snap.get("status");
      if (status !== "preparing") {
        throw new ServerError("Start preparing this order before marking it completed.");
      }
      tx.update(ref, {
        status: "served",
        servedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  }

  toData(): DiningRequestData {
    return this.data;
  }
}
