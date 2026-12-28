import { resolveBookingStatus } from "@/components/admin/BookingsTab/bookings.utils";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData, CleaningAssignmentData, RoomCleaningData } from "@/types/admin";
import type { RoomData } from "@/types/room";

export type RoomState = "redo" | "guest_left" | "occupied" | "empty";

export type StaffRoom = {
  id: string;
  number: string;
  name: string;
  /** False for a closed room, listed only because a guest is still in it: charges yes, cleaning no. */
  active: boolean;
  state: RoomState;
  last: RoomCleaningData | undefined;
  assignment: CleaningAssignmentData | undefined;
  /** Guests checked in now: only their charges can still be changed. */
  stays: BookingData[];
};

export const ROOM_STATE_BADGE: Record<RoomState, BadgeVariant> = {
  redo: "danger",
  guest_left: "accent",
  occupied: "brand",
  empty: "muted",
};

const STATE_ORDER: RoomState[] = ["redo", "guest_left", "occupied", "empty"];

/** When the guest left: the front desk's check-out time, or the end of the planned stay if nobody recorded one. */
const leftAt = (booking: BookingData) => (booking.checkedOutAt ?? new Date(booking.checkOut)).getTime();

/**
 * Every room staff work in, most urgent first: sent back by the admin, guest left since the last cleaning, guest
 * staying, empty. `rooms` are the active rooms in number order; `cleanings` must be newest first.
 */
export function listStaffRooms(
  rooms: RoomData[],
  bookings: BookingData[],
  cleanings: RoomCleaningData[],
  assignments: CleaningAssignmentData[],
  todayIso: string,
): StaffRoom[] {
  const activeIds = new Set(rooms.map(({ id }) => id));
  const closedInUse = bookings
    .filter((booking) => booking.status === "checked_in" && !activeIds.has(booking.roomId))
    .map((booking) => ({ id: booking.roomId, number: booking.roomNumber, name: booking.roomName }));
  const listed = new Map([...rooms, ...closedInUse].map((room) => [room.id, room]));

  return [...listed.values()]
    .map(({ id, number, name }) => {
      const last = cleanings.find((cleaning) => cleaning.roomId === id);
      // A submission just sent has no server time yet: treat it as now.
      const cleanedAt = last ? (last.submittedAt?.getTime() ?? Infinity) : 0;
      const inRoom = bookings.filter((booking) => booking.roomId === id);
      const stays = inRoom.filter((booking) => booking.status === "checked_in");
      const guestLeft = inRoom.some(
        (booking) => resolveBookingStatus(booking, todayIso) === "checked_out" && leftAt(booking) > cleanedAt,
      );

      let state: RoomState = "empty";
      if (last?.status === "sent_back") state = "redo";
      else if (stays.length > 0) state = "occupied";
      else if (guestLeft) state = "guest_left";
      const assignment = assignments.find((item) => item.id === id);
      return { id, number, name, active: activeIds.has(id), state, last, assignment, stays };
    })
    .sort((a, b) => STATE_ORDER.indexOf(a.state) - STATE_ORDER.indexOf(b.state));
}
