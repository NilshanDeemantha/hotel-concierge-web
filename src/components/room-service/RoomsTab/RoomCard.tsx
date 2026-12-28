import { Icon } from "@/components/ui/Icon";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ROOM_SERVICE_TEXT } from "@/content/admin/common";
import type { BookingData } from "@/types/admin";
import { formatCurrency, formatShortDateTime } from "@/utils/format";
import { ROOM_STATE_BADGE, type StaffRoom } from "./rooms.utils";
import {
  AdminNoteBox,
  AdminNoteLabel,
  AssignedText,
  LastCleanedText,
  RoomActionBtn,
  RoomCardFrame,
  RoomFooter,
  RoomHeaderRow,
  RoomHeadline,
  RoomIdentity,
  RoomNumberBadge,
  RoomStatusBadge,
  RoomTitleBox,
  StayBox,
  StayCharges,
  StayGuest,
} from "./RoomsTab.styles";

const unpaidLKR = (stay: BookingData) =>
  stay.folioItems.filter((item) => !item.paid).reduce((sum, item) => sum + item.totalLKR, 0);

/** One room: its state, whose list it is on, and the two jobs staff do there (cleaning, and the guest's charges). */
export function RoomCard({
  room,
  mine,
  onClean,
  onCharges,
}: {
  room: StaffRoom;
  mine: boolean;
  onClean: () => void;
  onCharges: (stay: BookingData) => void;
}) {
  const { last, state, assignment } = room;
  const roomLabel = CLEANING_TEXT.room(room.number);
  return (
    <RoomCardFrame>
      <RoomHeaderRow>
        <RoomIdentity>
          <RoomNumberBadge aria-hidden="true">{room.number}</RoomNumberBadge>
          <RoomTitleBox>
            <RoomHeadline>{room.name || roomLabel}</RoomHeadline>
            {assignment ? (
              <AssignedText $mine={mine}>
                {mine ? CLEANING_TEXT.assignedToYou : CLEANING_TEXT.assignedTo(assignment.name)}
              </AssignedText>
            ) : null}
          </RoomTitleBox>
        </RoomIdentity>
        <RoomStatusBadge variant={ROOM_STATE_BADGE[state]} size="xs">
          {CLEANING_TEXT.roomStates[state]}
        </RoomStatusBadge>
      </RoomHeaderRow>

      {room.stays.map((stay) => (
        <StayBox key={stay.id}>
          <StayGuest>
            {stay.checkInRegistration?.primaryGuestName || stay.guestName} · {stay.reference}
          </StayGuest>
          <StayCharges>
            {ROOM_SERVICE_TEXT.stayCharges(stay.folioItems.length, formatCurrency(unpaidLKR(stay)))}
          </StayCharges>
        </StayBox>
      ))}

      <LastCleanedText>
        {last
          ? CLEANING_TEXT.lastCleaned(formatShortDateTime(last.submittedAt), CLEANING_TEXT.statuses[last.status])
          : CLEANING_TEXT.neverCleaned}
      </LastCleanedText>
      {state === "redo" && last ? (
        <AdminNoteBox>
          <AdminNoteLabel>{CLEANING_TEXT.adminNote}: </AdminNoteLabel>
          {last.reviewNote}
        </AdminNoteBox>
      ) : null}

      <RoomFooter>
        {room.active ? (
          <RoomActionBtn type="button" aria-label={`${CLEANING_TEXT.cleanAction}: ${roomLabel}`} onClick={onClean}>
            <Icon name="sparkles" size={15} strokeWidth={2.1} />
            <span>{CLEANING_TEXT.cleanAction}</span>
          </RoomActionBtn>
        ) : null}
        {room.stays.map((stay) => (
          <RoomActionBtn
            key={stay.id}
            type="button"
            $tone="outline"
            aria-label={`${ROOM_SERVICE_TEXT.chargesAction}: ${roomLabel}, ${stay.reference}`}
            onClick={() => onCharges(stay)}
          >
            <Icon name="receipt" size={15} strokeWidth={2.1} />
            <span>{ROOM_SERVICE_TEXT.chargesAction}</span>
          </RoomActionBtn>
        ))}
      </RoomFooter>
    </RoomCardFrame>
  );
}
