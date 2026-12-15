import { BOOKING_STATUS_BADGE, resolveBookingStatus } from "@/components/admin/BookingsTab/bookings.utils";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { ROOM_SERVICE_TEXT } from "@/content/admin/common";
import type { BookingData } from "@/types/admin";
import { formatCurrency } from "@/utils/format";
import {
  ChargesEmptyText,
  ChargesMoreHint,
  ChargesPreviewAmount,
  ChargesPreviewBox,
  ChargesPreviewHeader,
  ChargesPreviewItem,
  ChargesPreviewLabel,
  ChargesPreviewList,
  RoomNumberBadge,
  RoomServiceActionBtn,
  RoomServiceBrandIcon,
  RoomServiceCardFrame,
  RoomServiceChipsRow,
  RoomServiceFooter,
  RoomServiceHeaderRow,
  RoomServiceHeadline,
  RoomServiceIdentity,
  RoomServiceInfoNote,
  RoomServiceMetaBox,
  RoomServiceMetaLine,
  RoomServiceStatusBadge,
  RoomServiceSubline,
  RoomServiceTitleBox,
  RoomServiceTotalAmount,
  RoomServiceTotalLabel,
  RoomServiceTotalRow,
} from "./RoomServiceBookingsTab.styles";

export function RoomServiceCard({
  booking,
  todayIso,
  onManageCharges,
}: {
  booking: BookingData;
  todayIso: string;
  onManageCharges: (booking: BookingData) => void;
}) {
  const effectiveStatus = resolveBookingStatus(booking, todayIso);
  const displayName = booking.checkInRegistration?.primaryGuestName || booking.guestName;
  const adults = booking.checkInRegistration?.adultsCount ?? (booking.adults || 1);
  const children = booking.checkInRegistration?.childrenCount ?? (booking.children || 0);
  const mealPlanLabel = booking.mealPlan
    ? (BOOKINGS_TEXT.mealPlans[booking.mealPlan] ?? booking.mealPlan)
    : "";
  const roomTitle = booking.roomName || booking.roomType || `Room ${booking.roomNumber}`;

  const totalChargesLKR = booking.folioItems.reduce((sum, item) => sum + item.totalLKR, 0);
  const unpaidChargesLKR = booking.folioItems
    .filter((item) => !item.paid)
    .reduce((sum, item) => sum + item.totalLKR, 0);

  return (
    <RoomServiceCardFrame>
      <RoomServiceHeaderRow>
        <RoomServiceIdentity>
          <RoomNumberBadge aria-hidden="true">{booking.roomNumber || "—"}</RoomNumberBadge>
          <RoomServiceTitleBox>
            <RoomServiceHeadline>
              Room {booking.roomNumber} · {roomTitle}
            </RoomServiceHeadline>
            <RoomServiceSubline>
              {displayName} · {booking.reference}
            </RoomServiceSubline>
          </RoomServiceTitleBox>
        </RoomServiceIdentity>
        <RoomServiceStatusBadge variant={BOOKING_STATUS_BADGE[effectiveStatus] ?? "muted"} size="xs">
          {BOOKINGS_TEXT.statuses[effectiveStatus] ?? effectiveStatus}
        </RoomServiceStatusBadge>
      </RoomServiceHeaderRow>

      <RoomServiceMetaBox>
        <RoomServiceMetaLine>
          <RoomServiceBrandIcon name="calendarCheck" size={14} strokeWidth={2} />
          <span>{BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)}</span>
        </RoomServiceMetaLine>
        <RoomServiceChipsRow>
          <Badge variant="outline" size="xs">
            {BOOKINGS_TEXT.party(adults, children)}
          </Badge>
          {mealPlanLabel ? (
            <Badge variant="brand" size="xs">
              {mealPlanLabel}
            </Badge>
          ) : null}
        </RoomServiceChipsRow>
      </RoomServiceMetaBox>

      <ChargesPreviewBox>
        <ChargesPreviewHeader>
          <span>Minibar &amp; room charges</span>
          <span>{ROOM_SERVICE_TEXT.chargesCountLabel(booking.folioItems.length)}</span>
        </ChargesPreviewHeader>
        {booking.folioItems.length === 0 ? (
          <ChargesEmptyText>{ROOM_SERVICE_TEXT.noChargesPosted}</ChargesEmptyText>
        ) : (
          <ChargesPreviewList>
            {booking.folioItems.slice(0, 3).map((item) => (
              <ChargesPreviewItem key={item.id}>
                <ChargesPreviewLabel>
                  {item.quantity} × {item.label}
                </ChargesPreviewLabel>
                <ChargesPreviewAmount>{formatCurrency(item.totalLKR)}</ChargesPreviewAmount>
              </ChargesPreviewItem>
            ))}
            {booking.folioItems.length > 3 ? (
              <ChargesMoreHint>+{booking.folioItems.length - 3} more items</ChargesMoreHint>
            ) : null}
          </ChargesPreviewList>
        )}
      </ChargesPreviewBox>

      <RoomServiceFooter>
        <RoomServiceTotalRow>
          <RoomServiceTotalLabel>
            {booking.status === "checked_in" ? "For check-out bill" : "Logged room charges"}
          </RoomServiceTotalLabel>
          <RoomServiceTotalAmount>
            {formatCurrency(booking.status === "checked_in" ? unpaidChargesLKR : totalChargesLKR)}
          </RoomServiceTotalAmount>
        </RoomServiceTotalRow>

        {booking.status === "checked_in" ? (
          <RoomServiceActionBtn type="button" $tone="primary" onClick={() => onManageCharges(booking)}>
            <Icon name="bell" size={15} strokeWidth={2.2} />
            <span>{ROOM_SERVICE_TEXT.updateChargesAction}</span>
          </RoomServiceActionBtn>
        ) : effectiveStatus === "confirmed" ? (
          <RoomServiceInfoNote>{ROOM_SERVICE_TEXT.awaitingCheckInNote}</RoomServiceInfoNote>
        ) : effectiveStatus === "checked_out" ? (
          <RoomServiceActionBtn type="button" $tone="outline" onClick={() => onManageCharges(booking)}>
            <Icon name="receipt" size={15} strokeWidth={2.1} />
            <span>{ROOM_SERVICE_TEXT.viewPostedChargesAction}</span>
          </RoomServiceActionBtn>
        ) : null}
      </RoomServiceFooter>
    </RoomServiceCardFrame>
  );
}
