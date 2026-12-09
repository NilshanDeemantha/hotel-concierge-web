import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import type { BookingData } from "@/types/admin";
import { formatDateTime } from "@/utils/format";
import {
  BookingCardFrame,
  BookingGuestName,
  BookingHeaderRow,
  BookingIdentity,
  BookingReference,
  BookingStatusBadge,
  BookingStatusNote,
  BookingStayLine,
  BookingTimestamp,
  BookingTotal,
} from "./BookingsTab.styles";
import { BOOKING_STATUS_BADGE, formatBookingStatusNote } from "./bookings.utils";

export function BookingCard({ booking }: { booking: BookingData }) {
  return (
    <BookingCardFrame as="li">
      <BookingHeaderRow>
        <BookingIdentity>
          <BookingReference>{booking.reference}</BookingReference>
          <BookingGuestName>{booking.guestName}</BookingGuestName>
        </BookingIdentity>
        <BookingStatusBadge variant={BOOKING_STATUS_BADGE[booking.status] ?? "muted"}>
          {BOOKINGS_TEXT.statuses[booking.status] ?? booking.status}
        </BookingStatusBadge>
      </BookingHeaderRow>
      <p>{BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType, booking.mealPlan)}</p>
      <BookingStayLine>{BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)}</BookingStayLine>
      <BookingTotal>{BOOKINGS_TEXT.total(booking.totalLKR)}</BookingTotal>
      <BookingStatusNote>{formatBookingStatusNote(booking)}</BookingStatusNote>
      <BookingTimestamp>{BOOKINGS_TEXT.booked(formatDateTime(booking.createdAt))}</BookingTimestamp>
    </BookingCardFrame>
  );
}
