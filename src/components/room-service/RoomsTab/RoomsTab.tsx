"use client";

import { useState } from "react";
import { AdminSearchInput, AdminStatePanel, AdminToolbar } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useActiveRooms, useBookings, useCleaningAssignments, useRoomCleanings } from "@/hooks/admin/useAdminData";
import { useAuth } from "@/providers/AuthProvider";
import { dateKey } from "@/utils/calendar";
import { CleaningForm } from "./CleaningForm";
import { RoomCard } from "./RoomCard";
import { listStaffRooms, type StaffRoom } from "./rooms.utils";
import { RoomServiceChargesModal } from "./RoomServiceChargesModal";
import { RoomGrid, RoomsStack } from "./RoomsTab.styles";

type RoomView = "mine" | "all";

const matches = (room: StaffRoom, query: string) =>
  [
    room.number,
    room.name,
    ...room.stays.flatMap((stay) => [
      stay.reference,
      stay.guestName,
      stay.checkInRegistration?.primaryGuestName ?? "",
    ]),
  ].some((text) => text.toLowerCase().includes(query));

/** The room service page: every room, its cleaning, and the charges of the guest staying in it. */
export function RoomsTab() {
  const { user } = useAuth();
  const rooms = useActiveRooms();
  const bookings = useBookings();
  const cleanings = useRoomCleanings();
  const assignments = useCleaningAssignments();
  const [todayIso] = useState(() => dateKey(new Date()));
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<RoomView | null>(null);
  const [cleaning, setCleaning] = useState<StaffRoom | null>(null);
  const [stayId, setStayId] = useState<string | null>(null);

  const all =
    rooms.data && bookings.data && cleanings.data && assignments.data
      ? listStaffRooms(
          rooms.data,
          bookings.data.map(({ data }) => data),
          cleanings.data.map(({ data }) => data),
          assignments.data.map(({ data }) => data),
          todayIso,
        )
      : null;

  if (cleaning) {
    // Live, so a request added meanwhile shows up. Falls back to the room as opened, so nothing takes the form away.
    const room = all?.find(({ id }) => id === cleaning.id) ?? cleaning;
    return <CleaningForm room={room} todayIso={todayIso} onClose={() => setCleaning(null)} />;
  }

  const failed = [rooms, bookings, cleanings, assignments].find((list) => list.error);
  if (failed) return <LoadError message={failed.error} onRetry={failed.retry} />;
  if (!all) {
    return <AdminStatePanel icon="bed" role="status" message={ADMIN_TEXT.loading} />;
  }

  const stay = bookings.data?.find(({ id }) => id === stayId)?.data;
  if (all.length === 0) return <AdminStatePanel icon="bed" message={CLEANING_TEXT.noRooms} />;

  const isMine = (room: StaffRoom) => room.assignment !== undefined && room.assignment.uid === user?.uid;
  const mine = all.filter(isMine);
  // Opens on the person's own rooms when they have any.
  const view = picked ?? (mine.length > 0 ? "mine" : "all");
  const query = search.trim().toLowerCase();
  const visible = (view === "mine" ? mine : all).filter((room) => matches(room, query));

  return (
    <RoomsStack>
      <AdminToolbar $stacked>
        <FilterPills
          label={CLEANING_TEXT.viewLabel}
          options={[
            { value: "mine", label: CLEANING_TEXT.myRooms, count: mine.length },
            { value: "all", label: CLEANING_TEXT.allRooms, count: all.length },
          ]}
          value={view}
          onChange={setPicked}
        />
        <AdminSearchInput
          value={search}
          placeholder={CLEANING_TEXT.searchPlaceholder}
          ariaLabel={CLEANING_TEXT.searchLabel}
          onChange={setSearch}
          fullWidth
        />
      </AdminToolbar>
      {visible.length === 0 ? (
        <AdminStatePanel icon="bed" message={query ? CLEANING_TEXT.noMatch : CLEANING_TEXT.noneMine} />
      ) : (
        <RoomGrid>
          {visible.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              mine={isMine(room)}
              todayIso={todayIso}
              onClean={() => setCleaning(room)}
              onCharges={(target) => setStayId(target.id)}
            />
          ))}
        </RoomGrid>
      )}
      {stay ? <RoomServiceChargesModal key={stay.id} booking={stay} onClose={() => setStayId(null)} /> : null}
    </RoomsStack>
  );
}
