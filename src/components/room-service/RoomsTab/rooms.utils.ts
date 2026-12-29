import { resolveBookingStatus } from "@/components/admin/BookingsTab/bookings.utils";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData, CleaningAssignmentData, RoomCleaningData } from "@/types/admin";
import type { RoomData } from "@/types/room";

export type RoomState = "guest_left" | "occupied" | "empty";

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
  /** The next paid booking of this room. */
  next: BookingData | undefined;
};

export const ROOM_STATE_BADGE: Record<RoomState, BadgeVariant> = {
  guest_left: "accent",
  occupied: "brand",
  empty: "muted",
};

/** The booking a cleaning makes the room ready for: the guest staying in it, or else the next one. */
export const cleanedFor = ({ stays, next }: StaffRoom) => stays[0] ?? next;

/** True once a cleaning for this booking has ticked the request. */
export const requestDone = (request: string, booking: BookingData, last: RoomCleaningData | undefined) =>
  last?.bookingReference === booking.reference && last.requests.includes(request);

function urgency(room: StaffRoom): number {
  if (room.state === "guest_left") return 0;
  const booking = cleanedFor(room);
  if (booking?.roomRequests.some((request) => !requestDone(request, booking, room.last))) return 1;
  return room.state === "occupied" ? 2 : 3;
}

/** When the guest left: the front desk's check-out time, or the end of the planned stay if nobody recorded one. */
const leftAt = (booking: BookingData) => (booking.checkedOutAt ?? new Date(booking.checkOut)).getTime();

/**
 * Every room staff work in, most urgent first: guest left since the last cleaning, guest requests still to do, guest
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
      if (stays.length > 0) state = "occupied";
      else if (guestLeft) state = "guest_left";
      const [next] = inRoom
        .filter((booking) => booking.status === "confirmed" && booking.checkOut > todayIso)
        .sort((a, b) => a.checkIn.localeCompare(b.checkIn));
      const assignment = assignments.find((item) => item.id === id);
      return { id, number, name, active: activeIds.has(id), state, last, assignment, stays, next };
    })
    .sort((a, b) => urgency(a) - urgency(b));
}
