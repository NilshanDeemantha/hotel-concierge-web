import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import type { BookingData } from "@/types/admin";
import { formatCurrency, formatDateTime } from "@/utils/format";
import {
  BookingActionButton,
  BookingActionsRow,
  BookingAvatar,
  BookingBrandIcon,
  BookingCardFrame,
  BookingExtrasAmount,
  BookingExtrasRow,
  BookingFooter,
  BookingGuestName,
  BookingHeaderRow,
  BookingIdentity,
  BookingMetaChipsRow,
  BookingReference,
  BookingRoomRow,
  BookingRoomTitle,
  BookingStatusBadge,
  BookingStatusNote,
  BookingStayBox,
  BookingStayLine,
  BookingTimestamp,
  BookingTitleBox,
  BookingTotal,
  BookingTotalLabel,
  BookingTotalRow,
} from "./BookingsTab.styles";
import {
  BOOKING_STATUS_BADGE,
  type BookingDiningSummary,
  computeFolioTotals,
  formatBookingStatusNote,
  resolveBookingStatus,
} from "./bookings.utils";
import type { FolioModalMode } from "./FolioCheckoutModal";
import { RoomRequests } from "./RoomRequests";

export function BookingCard({
  booking,
  diningSummary,
  todayIso = "",
  onCheckIn,
  onOpenFolio,
}: {
  booking: BookingData;
  diningSummary: BookingDiningSummary;
  todayIso?: string;
  onCheckIn: (booking: BookingData) => void;
  onOpenFolio: (booking: BookingData, mode: FolioModalMode) => void;
}) {
  const effectiveStatus = resolveBookingStatus(booking, todayIso);
  const statusNote = formatBookingStatusNote(booking, todayIso);
  const mealPlanLabel = booking.mealPlan ? BOOKINGS_TEXT.mealPlans[booking.mealPlan] ?? booking.mealPlan : "";
  const roomDisplay = BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType);
  const displayName = booking.checkInRegistration?.primaryGuestName || booking.guestName;
  const initial = (displayName || "G").trim()[0] ?? "G";

  const liveTotals = computeFolioTotals({
    extraOrders: diningSummary.extraOrders,
    folioItems: booking.folioItems,
    settledDiningIds: booking.settledDiningIds,
    discountLKR: booking.checkoutSettlement?.discountLKR ?? 0,
  });
  const totalExtrasLKR = booking.checkoutSettlement?.totalExtrasLKR ?? liveTotals.totalExtrasLKR;
  const reg = booking.checkInRegistration;

  return (
    <BookingCardFrame>
      <BookingHeaderRow>
        <BookingIdentity>
          <BookingAvatar aria-hidden="true">{initial}</BookingAvatar>
          <BookingTitleBox>
            <BookingReference>{booking.reference}</BookingReference>
            <BookingGuestName>{displayName}</BookingGuestName>
          </BookingTitleBox>
        </BookingIdentity>
        <BookingStatusBadge variant={BOOKING_STATUS_BADGE[effectiveStatus] ?? "muted"} size="xs">
          {BOOKINGS_TEXT.statuses[effectiveStatus] ?? effectiveStatus}
        </BookingStatusBadge>
      </BookingHeaderRow>

      <BookingStayBox>
        <BookingRoomRow>
          <BookingRoomTitle>
            <BookingBrandIcon name="bed" size={15} strokeWidth={2} />
            <span>{roomDisplay}</span>
          </BookingRoomTitle>
          {mealPlanLabel ? (
            <Badge variant="brand" size="xs">
              {mealPlanLabel}
            </Badge>
          ) : null}
        </BookingRoomRow>
        <BookingStayLine>
          <BookingBrandIcon name="calendarCheck" size={14} strokeWidth={2} />
          <span>{BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)}</span>
        </BookingStayLine>
        <BookingMetaChipsRow>
          <Badge variant="outline" size="xs">
            {BOOKINGS_TEXT.party(
              reg?.adultsCount ?? (booking.adults || 1),
              reg?.childrenCount ?? (booking.children || 0),
            )}
          </Badge>
          {reg ? (
            <>
              <Badge variant="outline" size="xs">
                {(BOOKINGS_TEXT.idTypes[reg.idType] ?? reg.idType).split(" ")[0]}: {reg.idNumber}
              </Badge>
              {reg.adultGuests.length > 1 ? (
                <Badge variant="outline" size="xs">
                  +{reg.adultGuests.length - 1} adult {reg.adultGuests.length - 1 === 1 ? "ID" : "IDs"}
                </Badge>
              ) : null}
            </>
          ) : null}
          {diningSummary.extraOrders.length > 0 ? (
            <Badge variant="accent" size="xs">
              +{diningSummary.extraOrders.length} extra {diningSummary.extraOrders.length === 1 ? "meal" : "meals"}
            </Badge>
          ) : null}
        </BookingMetaChipsRow>
      </BookingStayBox>

      {["payment_pending", "confirmed", "checked_in"].includes(effectiveStatus) ? <RoomRequests booking={booking} /> : null}

      <BookingFooter>
        <BookingTotalRow>
          <BookingTotalLabel>{BOOKINGS_TEXT.totalLabel}</BookingTotalLabel>
          <BookingTotal>{BOOKINGS_TEXT.total(booking.totalLKR)}</BookingTotal>
        </BookingTotalRow>

        {(booking.status === "checked_in" || totalExtrasLKR > 0) ? (
          <BookingExtrasRow>
            <span>{BOOKINGS_TEXT.extrasLabel}</span>
            <BookingExtrasAmount>
              {formatCurrency(totalExtrasLKR)}
              {booking.status === "checked_in" && liveTotals.balanceDueLKR > 0
                ? ` (${formatCurrency(liveTotals.balanceDueLKR)} due)`
                : booking.status === "checked_out" && totalExtrasLKR > 0
                  ? " (Paid)"
                  : ""}
            </BookingExtrasAmount>
          </BookingExtrasRow>
        ) : null}

        {statusNote ? <BookingStatusNote>{statusNote}</BookingStatusNote> : null}

        {effectiveStatus === "confirmed" && booking.status === "confirmed" ? (
          <BookingActionsRow>
            <BookingActionButton type="button" $tone="primary" onClick={() => onCheckIn(booking)}>
              <Icon name="key" size={14} strokeWidth={2.2} />
              <span>{BOOKINGS_TEXT.checkInAction}</span>
            </BookingActionButton>
          </BookingActionsRow>
        ) : booking.status === "checked_in" ? (
          <BookingActionsRow>
            <BookingActionButton
              type="button"
              $tone="outline"
              onClick={() => onOpenFolio(booking, "folio")}
            >
              <Icon name="receipt" size={14} strokeWidth={2.2} />
              <span>{BOOKINGS_TEXT.manageFolioAction}</span>
            </BookingActionButton>
            <BookingActionButton
              type="button"
              $tone="complete"
              onClick={() => onOpenFolio(booking, "checkout")}
            >
              <Icon name="logOut" size={14} strokeWidth={2.2} />
              <span>{BOOKINGS_TEXT.checkOutAction}</span>
            </BookingActionButton>
          </BookingActionsRow>
        ) : effectiveStatus === "checked_out" ? (
          <BookingActionsRow>
            <BookingActionButton
              type="button"
              $tone="outline"
              onClick={() => onOpenFolio(booking, "receipt")}
            >
              <Icon name="receipt" size={14} strokeWidth={2.1} />
              <span>{BOOKINGS_TEXT.viewStayAction}</span>
            </BookingActionButton>
          </BookingActionsRow>
        ) : null}

        <BookingTimestamp>{BOOKINGS_TEXT.booked(formatDateTime(booking.createdAt))}</BookingTimestamp>
      </BookingFooter>
    </BookingCardFrame>
  );
}
