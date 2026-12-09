import type { QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import type { PaymentData } from "@/types/admin";
import { Model } from "./Model";

const stringField = (snapshot: QueryDocumentSnapshot, key: string): string => {
  const value = snapshot.get(key);
  return typeof value === "string" ? value : "";
};

const numberField = (snapshot: QueryDocumentSnapshot, key: string): number => {
  const value = snapshot.get(key);
  return typeof value === "number" ? value : 0;
};

const stringArrayField = (snapshot: QueryDocumentSnapshot, key: string): string[] => {
  const value = snapshot.get(key);
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
};

/** One Stripe payment record per booking in `payments`. Server-managed; staff have read-only access. */
export class Payment extends Model<PaymentData> {
  static collection = "payments";
  static limit: number = COLLECTION_LIMITS.payments;

  readonly data: PaymentData;

  constructor(data: PaymentData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Payment {
    const amountLKR = numberField(snapshot, "amountLKR") || Math.round(numberField(snapshot, "amountMinor") / 100);
    const amountPaidMinor = numberField(snapshot, "amountPaidMinor");
    const refundedMinor = numberField(snapshot, "refundedAmountMinor");
    const status = stringField(snapshot, "status");
    const amountPaidLKR =
      amountPaidMinor > 0
        ? Math.round(amountPaidMinor / 100)
        : ["paid", "refunded", "partially_refunded", "refund_failed"].includes(status)
          ? amountLKR
          : 0;
    const refundedLKR =
      refundedMinor > 0
        ? Math.round(refundedMinor / 100)
        : status === "refunded"
          ? amountPaidLKR || amountLKR
          : 0;

    return new Payment({
      id: snapshot.id,
      bookingId: stringField(snapshot, "bookingId") || snapshot.id,
      uid: stringField(snapshot, "uid"),
      reference: stringField(snapshot, "reference"),
      status,
      amountLKR,
      amountPaidLKR,
      refundedLKR,
      currency: (stringField(snapshot, "currency") || "lkr").toUpperCase(),
      customerEmail: stringField(snapshot, "customerEmail"),
      paymentMethodTypes: stringArrayField(snapshot, "paymentMethodTypes"),
      paymentIntentId: stringField(snapshot, "paymentIntentId"),
      refundId: stringField(snapshot, "refundId"),
      expiresAt: Model.toDate(snapshot.get("expiresAt")),
      paidAt: Model.toDate(snapshot.get("paidAt")),
      refundedAt: Model.toDate(snapshot.get("refundedAt")),
      createdAt: Model.toDate(snapshot.get("createdAt")),
    });
  }

  /** Most recent payment activity first. */
  static newestFirst(a: Payment, b: Payment): number {
    const timeOf = (item: Payment) =>
      (item.data.refundedAt ?? item.data.paidAt ?? item.data.createdAt)?.getTime() ?? 0;
    return timeOf(b) - timeOf(a);
  }

  toData(): PaymentData {
    return this.data;
  }
}
