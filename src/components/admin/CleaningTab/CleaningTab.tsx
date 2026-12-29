"use client";

import { useState } from "react";
import { AdminSearchInput, AdminStatePanel, AdminToolbar } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useRoomCleanings } from "@/hooks/admin/useAdminData";
import type { RoomCleaningData } from "@/types/admin";
import { formatShortDateTime } from "@/utils/format";
import { AssignRooms } from "./AssignRooms";
import { CleaningCard } from "./CleaningCard";
import { CleaningGrid, CleaningStack } from "./CleaningTab.styles";

type CleaningView = "assign" | "records";

const matches = (cleaning: RoomCleaningData, query: string) =>
  [
    CLEANING_TEXT.room(cleaning.roomNumber),
    cleaning.roomName,
    cleaning.guestName,
    cleaning.bookingReference,
    cleaning.submittedByName,
    formatShortDateTime(cleaning.submittedAt),
  ].some((text) => text.toLowerCase().includes(query));

/** Admin side of room cleaning: give rooms to staff, and look up the proof of any cleaned room. */
export function CleaningTab() {
  const list = useRoomCleanings();
  const [view, setView] = useState<CleaningView>("assign");
  const [search, setSearch] = useState("");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="video" role="status" message={ADMIN_TEXT.loading} />;

  const cleanings = list.data.map(({ data }) => data);
  const query = search.trim().toLowerCase();
  const visible = cleanings.filter((cleaning) => matches(cleaning, query));

  return (
    <CleaningStack>
      <AdminToolbar $stacked>
        <FilterPills
          label={CLEANING_TEXT.filterLabel}
          options={[
            { value: "assign", label: CLEANING_TEXT.assignView },
            { value: "records", label: CLEANING_TEXT.recordsView, count: cleanings.length },
          ]}
          value={view}
          onChange={setView}
        />
        {view === "records" ? (
          <AdminSearchInput
            value={search}
            placeholder={CLEANING_TEXT.recordSearchPlaceholder}
            ariaLabel={CLEANING_TEXT.recordSearchLabel}
            onChange={setSearch}
            fullWidth
          />
        ) : null}
      </AdminToolbar>
      {view === "assign" ? (
        <AssignRooms cleanings={cleanings} />
      ) : visible.length === 0 ? (
        <AdminStatePanel icon="video" message={query ? CLEANING_TEXT.noRecordMatch : CLEANING_TEXT.noRecords} />
      ) : (
        <CleaningGrid>
          {visible.map((cleaning) => (
            <CleaningCard key={cleaning.id} cleaning={cleaning} />
          ))}
        </CleaningGrid>
      )}
    </CleaningStack>
  );
}
