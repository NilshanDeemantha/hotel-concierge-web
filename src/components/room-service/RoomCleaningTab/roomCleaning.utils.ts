import { resolveBookingStatus } from "@/components/admin/BookingsTab/bookings.utils";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData, RoomCleaningData } from "@/types/admin";
import type { RoomData } from "@/types/room";

export type RoomCleaningState = "redo" | "guest_left" | "occupied" | "empty";

export type CleaningRoom = {
  id: string;
  number: string;
  name: string;
  state: RoomCleaningState;
  last: RoomCleaningData | undefined;
};

export const ROOM_STATE_BADGE: Record<RoomCleaningState, BadgeVariant> = {
  redo: "danger",
  guest_left: "accent",
  occupied: "brand",
  empty: "muted",
};

const STATE_ORDER: RoomCleaningState[] = ["redo", "guest_left", "occupied", "empty"];

/** When the guest left: the front desk's check-out time, or the end of the planned stay if nobody recorded one. */
const leftAt = (booking: BookingData) => (booking.checkedOutAt ?? new Date(booking.checkOut)).getTime();

/**
 * Every room with its cleaning state, most urgent first: sent back by the admin, guest left since the last cleaning,
 * guest staying, empty. `cleanings` must be newest first and `rooms` in room number order.
 */
export function listCleaningRooms(
  rooms: RoomData[],
  bookings: BookingData[],
  cleanings: RoomCleaningData[],
  todayIso: string,
): CleaningRoom[] {
  return rooms
    .map(({ id, number, name }) => {
      const last = cleanings.find((cleaning) => cleaning.roomId === id);
      // A submission just sent has no server time yet: treat it as now.
      const cleanedAt = last ? (last.submittedAt?.getTime() ?? Infinity) : 0;
      const stays = bookings.filter((booking) => booking.roomId === id);
      const has = (status: string, test: (booking: BookingData) => boolean = () => true) =>
        stays.some((booking) => resolveBookingStatus(booking, todayIso) === status && test(booking));

      let state: RoomCleaningState = "empty";
      if (last?.status === "sent_back") state = "redo";
      else if (has("checked_in")) state = "occupied";
      else if (has("checked_out", (booking) => leftAt(booking) > cleanedAt)) state = "guest_left";
      return { id, number, name, state, last };
    })
    .sort((a, b) => STATE_ORDER.indexOf(a.state) - STATE_ORDER.indexOf(b.state));
}
