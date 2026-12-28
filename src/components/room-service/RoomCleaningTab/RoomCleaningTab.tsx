"use client";

import { useState } from "react";
import { AdminSearchInput, AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import {
  RoomNumberBadge,
  RoomServiceActionBtn,
  RoomServiceCardFrame,
  RoomServiceFooter,
  RoomServiceGrid,
  RoomServiceHeaderRow,
  RoomServiceHeadline,
  RoomServiceIdentity,
  RoomServiceStack,
  RoomServiceStatusBadge,
  RoomServiceTitleBox,
} from "@/components/room-service/RoomServiceBookingsTab/RoomServiceBookingsTab.styles";
import { Icon } from "@/components/ui/Icon";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useActiveRooms, useBookings, useRoomCleanings } from "@/hooks/admin/useAdminData";
import { dateKey } from "@/utils/calendar";
import { formatShortDateTime } from "@/utils/format";
import { CleaningForm } from "./CleaningForm";
import { listCleaningRooms, ROOM_STATE_BADGE, type CleaningRoom } from "./roomCleaning.utils";
import { AdminNoteBox, AdminNoteLabel, LastCleanedText } from "./RoomCleaningTab.styles";

function CleaningRoomCard({ room, onClean }: { room: CleaningRoom; onClean: () => void }) {
  const { last, state } = room;
  return (
    <RoomServiceCardFrame>
      <RoomServiceHeaderRow>
        <RoomServiceIdentity>
          <RoomNumberBadge aria-hidden="true">{room.number}</RoomNumberBadge>
          <RoomServiceTitleBox>
            <RoomServiceHeadline>{room.name || CLEANING_TEXT.room(room.number)}</RoomServiceHeadline>
          </RoomServiceTitleBox>
        </RoomServiceIdentity>
        <RoomServiceStatusBadge variant={ROOM_STATE_BADGE[state]} size="xs">
          {CLEANING_TEXT.roomStates[state]}
        </RoomServiceStatusBadge>
      </RoomServiceHeaderRow>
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
      <RoomServiceFooter>
        <RoomServiceActionBtn
          type="button"
          aria-label={`${CLEANING_TEXT.cleanAction}: ${CLEANING_TEXT.room(room.number)}`}
          onClick={onClean}
        >
          <Icon name="sparkles" size={15} strokeWidth={2.1} />
          <span>{CLEANING_TEXT.cleanAction}</span>
        </RoomServiceActionBtn>
      </RoomServiceFooter>
    </RoomServiceCardFrame>
  );
}

/** Room service cleaning: pick a room, then tick the checklist and film it. */
export function RoomCleaningTab() {
  const rooms = useActiveRooms();
  const bookings = useBookings();
  const cleanings = useRoomCleanings();
  const [todayIso] = useState(() => dateKey(new Date()));
  const [search, setSearch] = useState("");
  // Keeps the room as it was when opened, so a live update never takes the form away.
  const [active, setActive] = useState<CleaningRoom | null>(null);

  if (active) return <CleaningForm room={active} onClose={() => setActive(null)} />;

  const failed = [rooms, bookings, cleanings].find((list) => list.error);
  if (failed) return <LoadError message={failed.error} onRetry={failed.retry} />;
  if (!rooms.data || !bookings.data || !cleanings.data) {
    return <AdminStatePanel icon="bed" role="status" message={ADMIN_TEXT.loading} />;
  }
  if (rooms.data.length === 0) return <AdminStatePanel icon="bed" message={CLEANING_TEXT.noRooms} />;

  const query = search.trim().toLowerCase();
  const visible = listCleaningRooms(
    rooms.data,
    bookings.data.map(({ data }) => data),
    cleanings.data.map(({ data }) => data),
    todayIso,
  ).filter((room) => `${room.number} ${room.name}`.toLowerCase().includes(query));

  return (
    <RoomServiceStack>
      <AdminSearchInput
        value={search}
        placeholder={CLEANING_TEXT.searchPlaceholder}
        ariaLabel={CLEANING_TEXT.searchLabel}
        onChange={setSearch}
        fullWidth
      />
      {visible.length === 0 ? (
        <AdminStatePanel icon="bed" message={CLEANING_TEXT.noMatch} />
      ) : (
        <RoomServiceGrid>
          {visible.map((room) => (
            <CleaningRoomCard key={room.id} room={room} onClean={() => setActive(room)} />
          ))}
        </RoomServiceGrid>
      )}
    </RoomServiceStack>
  );
}
