import type { QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import type { BookingData } from "@/types/admin";
import { Model } from "./Model";

const stringField = (snapshot: QueryDocumentSnapshot, key: string): string => {
  const value = snapshot.get(key);
  return typeof value === "string" ? value : "";
};

const numberField = (snapshot: QueryDocumentSnapshot, key: string): number => {
  const value = snapshot.get(key);
  return typeof value === "number" ? value : 0;
};

/** One booking created through Xenia. Server-managed; staff have read-only access. */
export class Booking extends Model<BookingData> {
  static collection = "bookings";
  static limit: number = COLLECTION_LIMITS.bookings;

  readonly data: BookingData;

  constructor(data: BookingData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Booking {
    return new Booking({
      id: snapshot.id,
      reference: stringField(snapshot, "reference"),
      status: stringField(snapshot, "status"),
      uid: stringField(snapshot, "uid"),
      guestName: stringField(snapshot, "guestName"),
      roomNumber: stringField(snapshot, "roomNumber"),
      roomName: stringField(snapshot, "roomName"),
      roomType: stringField(snapshot, "roomType"),
      mealPlan: stringField(snapshot, "mealPlan"),
      checkIn: stringField(snapshot, "checkIn"),
      checkOut: stringField(snapshot, "checkOut"),
      nights: numberField(snapshot, "nights"),
      totalLKR: numberField(snapshot, "totalLKR"),
      paymentDeadline: Model.toDate(snapshot.get("paymentDeadline")),
      paidAt: Model.toDate(snapshot.get("paidAt")),
      cancelReason: stringField(snapshot, "cancelReason"),
      refundStatus: stringField(snapshot, "refundStatus"),
      refundLKR: numberField(snapshot, "refundLKR"),
      refundPercent: numberField(snapshot, "refundPercent"),
      createdAt: Model.toDate(snapshot.get("createdAt")),
    });
  }

  /** Awaiting payment first, then soonest check-in first; cancelled bookings last. */
  static soonestFirst(a: Booking, b: Booking): number {
    const rank = (booking: Booking) =>
      booking.data.status === "payment_pending" ? 0 : booking.data.status === "cancelled" ? 2 : 1;
    return rank(a) - rank(b) || a.data.checkIn.localeCompare(b.data.checkIn);
  }

  toData(): BookingData {
    return this.data;
  }
}
