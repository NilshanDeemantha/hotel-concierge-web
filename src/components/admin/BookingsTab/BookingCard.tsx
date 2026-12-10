import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import type { BookingData } from "@/types/admin";
import { formatDateTime } from "@/utils/format";
import {
  BookingAvatar,
  BookingCardFrame,
  BookingFooter,
  BookingGuestName,
  BookingHeaderRow,
  BookingIdentity,
  BookingReference,
  BookingRoomRow,
  BookingRoomTitle,
  BookingStatusBadge,
  BookingStatusNote,
  BookingStayBox,
  BookingStayLine,
  BookingTimestamp,
  BookingTotal,
  BookingTotalLabel,
  BookingTotalRow,
} from "./BookingsTab.styles";
import { BOOKING_STATUS_BADGE, formatBookingStatusNote, resolveBookingStatus } from "./bookings.utils";

export function BookingCard({ booking, todayIso = "" }: { booking: BookingData; todayIso?: string }) {
  const effectiveStatus = resolveBookingStatus(booking, todayIso);
  const statusNote = formatBookingStatusNote(booking, todayIso);
  const mealPlanLabel = booking.mealPlan ? BOOKINGS_TEXT.mealPlans[booking.mealPlan] ?? booking.mealPlan : "";
  const roomDisplay = BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType);
  const initial = (booking.guestName || "G").trim()[0] ?? "G";

  return (
    <BookingCardFrame>
      <BookingHeaderRow>
        <BookingIdentity>
          <BookingAvatar aria-hidden="true">{initial}</BookingAvatar>
          <div className="min-w-0">
            <BookingReference>{booking.reference}</BookingReference>
            <BookingGuestName>{booking.guestName}</BookingGuestName>
          </div>
        </BookingIdentity>
        <BookingStatusBadge variant={BOOKING_STATUS_BADGE[effectiveStatus] ?? "muted"} size="xs">
          {BOOKINGS_TEXT.statuses[effectiveStatus] ?? effectiveStatus}
        </BookingStatusBadge>
      </BookingHeaderRow>

      <BookingStayBox>
        <BookingRoomRow>
          <BookingRoomTitle>
            <Icon name="bed" size={15} strokeWidth={2} className="shrink-0 text-brand" />
            <span>{roomDisplay}</span>
          </BookingRoomTitle>
          {mealPlanLabel ? (
            <Badge variant="brand" size="xs">
              {mealPlanLabel}
            </Badge>
          ) : null}
        </BookingRoomRow>
        <BookingStayLine>
          <Icon name="calendarCheck" size={14} strokeWidth={2} className="shrink-0 text-brand" />
          <span>{BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)}</span>
        </BookingStayLine>
      </BookingStayBox>

      <BookingFooter>
        <BookingTotalRow>
          <BookingTotalLabel>{BOOKINGS_TEXT.totalLabel}</BookingTotalLabel>
          <BookingTotal>{BOOKINGS_TEXT.total(booking.totalLKR)}</BookingTotal>
        </BookingTotalRow>
        {statusNote ? <BookingStatusNote>{statusNote}</BookingStatusNote> : null}
        <BookingTimestamp>{BOOKINGS_TEXT.booked(formatDateTime(booking.createdAt))}</BookingTimestamp>
      </BookingFooter>
    </BookingCardFrame>
  );
}
