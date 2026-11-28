import { type QueryDocumentSnapshot } from "firebase/firestore";
import { MODEL_CONFIG } from "./config";
import { Model } from "./Model";

export type DiningItem = { name: string; course: string; priceLKR: number; specialRequest: string };

export type DiningRequestData = {
  id: string;
  reference: string;
  status: string;
  guestName: string;
  roomNumber: string;
  bookingReference: string;
  meal: string;
  service: string;
  items: DiningItem[];
  totalLKR: number;
  createdAt: Date | null;
};

/** One dining request a guest placed through Xenia. The server writes it; staff can only read it. */
export class DiningRequest extends Model<DiningRequestData> {
  static collection = "diningRequests";
  static limit: number = MODEL_CONFIG.limits.diningRequests;

  readonly data: DiningRequestData;

  constructor(data: DiningRequestData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(d: QueryDocumentSnapshot) {
    const s = (v: unknown) => (typeof v === "string" ? v : "");
    const items: unknown[] = Array.isArray(d.get("items")) ? d.get("items") : [];
    return new DiningRequest({
      id: d.id,
      reference: s(d.get("reference")),
      status: s(d.get("status")),
      guestName: s(d.get("guestName")),
      roomNumber: s(d.get("roomNumber")),
      bookingReference: s(d.get("bookingReference")),
      meal: s(d.get("meal")),
      service: s(d.get("service")),
      items: items.map((i) => {
        const item = (i ?? {}) as Record<string, unknown>;
        return { name: s(item.name), course: s(item.course), priceLKR: typeof item.priceLKR === "number" ? item.priceLKR : 0, specialRequest: s(item.specialRequest) };
      }),
      totalLKR: typeof d.get("totalLKR") === "number" ? d.get("totalLKR") : 0,
      createdAt: Model.toDate(d.get("createdAt")),
    });
  }

  /** New requests first (the kitchen's work), then the rest; the latest placed first within each. */
  static newestFirst(a: DiningRequest, b: DiningRequest) {
    const open = (x: DiningRequest) => (x.data.status === "requested" ? 0 : 1);
    return open(a) - open(b) || (b.data.createdAt?.getTime() ?? Infinity) - (a.data.createdAt?.getTime() ?? Infinity);
  }

  toData(): DiningRequestData {
    return this.data;
  }
}
