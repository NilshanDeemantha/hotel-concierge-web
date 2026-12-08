import { doc, runTransaction, serverTimestamp, where, type QueryDocumentSnapshot } from "firebase/firestore";
import { AVAILABILITY_LIMITS, COLLECTION_LIMITS } from "@/constants/domain";
import { AVAILABILITY_RANGE_MESSAGES, AVAILABILITY_TEXT } from "@/content/admin/availability";
import { db } from "@/lib/firebase";
import type { AvailabilityAction, AvailabilityData, DateKey, DayEntry } from "@/types/admin";
import { addDays, dateKey, nightsBetween } from "@/utils/calendar";
import { ServerError } from "@/utils/errors";
import { validateAvailabilityRange } from "@/utils/validation";
import { Model } from "./Model";

/**
 * One room's unavailable days in a single month (`availability/<roomId>_<YYYY-MM>`).
 * Unlisted days are free. Updates run inside a Firestore transaction to prevent double-booking races.
 */
export class Availability extends Model<AvailabilityData> {
  static collection = "availability";
  static limit: number = COLLECTION_LIMITS.availability;
  static writable = true;

  readonly roomId: string;
  readonly month: string;
  readonly days: Record<string, DayEntry>;

  constructor(data: AvailabilityData) {
    super(data);
    this.roomId = data.roomId;
    this.month = data.month;
    this.days = data.days;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Availability {
    return new Availability({
      id: snapshot.id,
      roomId: snapshot.get("roomId"),
      month: snapshot.get("month"),
      days: snapshot.get("days") ?? {},
    });
  }

  toData(): AvailabilityData {
    const { id, roomId, month, days } = this;
    return { id, roomId, month, days };
  }

  static idFor(roomId: string, month: string): string {
    return `${roomId}_${month}`;
  }

  static ofRoomQuery(roomId: string) {
    return this.listQuery(where("roomId", "==", roomId));
  }

  /** Flattens monthly availability documents into a DateKey -> DayEntry lookup map. */
  static takenDays(months: Availability[]): Map<DateKey, DayEntry> {
    const taken = new Map<DateKey, DayEntry>();
    for (const monthDoc of months) {
      for (const [day, entry] of Object.entries(monthDoc.days)) {
        taken.set(`${monthDoc.month}-${day}`, entry);
      }
    }
    return taken;
  }

  static dateKey = dateKey;
  static addDays = addDays;
  static nights = nightsBetween;

  static rangeProblem(from: DateKey, until: DateKey, note: string): string {
    const code = validateAvailabilityRange(from, until, note);
    return code ? AVAILABILITY_RANGE_MESSAGES[code] : "";
  }

  static conflicts(taken: Map<DateKey, DayEntry>, nights: DateKey[]): DateKey[] {
    return nights.filter((night) => taken.has(night));
  }

  /**
   * Atomically marks the specified nights as booked, blocked, or free.
   * Throws ServerError if any night is already taken when booking or blocking.
   */
  static async apply(roomId: string, nights: DateKey[], status: AvailabilityAction, note: string): Promise<void> {
    const trimmedNote = note.trim();
    const invalid =
      nights.length === 0 ||
      nights.length > AVAILABILITY_LIMITS.maxNights ||
      trimmedNote.length > AVAILABILITY_LIMITS.maxNoteLength;

    if (invalid) throw new ServerError(AVAILABILITY_TEXT.failed);

    const months = [...new Set(nights.map((night) => night.slice(0, 7)))];

    await runTransaction(db, async (tx) => {
      const refs = months.map((month) => doc(db, Availability.collection, Availability.idFor(roomId, month)));
      // All Firestore transaction reads must precede the first write.
      const snapshots = await Promise.all(refs.map((ref) => tx.get(ref)));

      snapshots.forEach((snap, index) => {
        const month = months[index];
        const days: Record<string, DayEntry> = { ...(snap.get("days") ?? {}) };

        for (const night of nights.filter((item) => item.startsWith(month))) {
          const day = night.slice(8);
          if (status === "free") {
            delete days[day];
          } else if (days[day]) {
            throw new ServerError(AVAILABILITY_TEXT.takenOn(night));
          } else {
            days[day] = trimmedNote ? { status, note: trimmedNote } : { status };
          }
        }

        if (status === "free" && !snap.exists()) return;

        tx.set(refs[index], {
          roomId,
          month,
          days,
          createdAt: snap.get("createdAt") ?? serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
    });
  }
}
