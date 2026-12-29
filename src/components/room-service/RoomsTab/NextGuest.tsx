import { Icon } from "@/components/ui/Icon";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import type { BookingData, RoomCleaningData } from "@/types/admin";
import { formatUtcDayLabel } from "@/utils/format";
import { requestDone } from "./rooms.utils";
import { RequestChip, RequestChips, StayBox, StayCharges, StayGuest } from "./RoomsTab.styles";

/** What the guest asked to have in the room; the ones the last cleaning ticked show a check mark. */
export function GuestRequests({ booking, last }: { booking: BookingData; last: RoomCleaningData | undefined }) {
  if (booking.roomRequests.length === 0) return null;
  return (
    <RequestChips aria-label={CLEANING_TEXT.guestRequests}>
      {booking.roomRequests.map((request) => {
        const done = requestDone(request, booking, last);
        return (
          <RequestChip key={request} $done={done}>
            <Icon name={done ? "check" : "plus"} size={13} strokeWidth={2.4} />
            {done ? CLEANING_TEXT.requestDone(request) : CLEANING_TEXT.requestToDo(request)}
          </RequestChip>
        );
      })}
    </RequestChips>
  );
}

/** Who arrives next in the room, and what they need there. */
export function NextGuest({
  booking,
  last,
  todayIso,
}: {
  booking: BookingData;
  last: RoomCleaningData | undefined;
  todayIso: string;
}) {
  return (
    <StayBox>
      <StayGuest>
        {booking.checkIn === todayIso
          ? CLEANING_TEXT.nextGuestToday
          : CLEANING_TEXT.nextGuest(formatUtcDayLabel(booking.checkIn))}
      </StayGuest>
      <StayCharges>
        {BOOKINGS_TEXT.party(booking.adults, booking.children)} · {booking.reference}
      </StayCharges>
      <GuestRequests booking={booking} last={last} />
    </StayBox>
  );
}
