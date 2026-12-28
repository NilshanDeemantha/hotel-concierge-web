"use client";

import { useState } from "react";
import { AdminStatePanel, AdminToolbar } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useRoomCleanings } from "@/hooks/admin/useAdminData";
import { AssignRooms } from "./AssignRooms";
import { CleaningCard } from "./CleaningCard";
import { CleaningGrid, CleaningStack } from "./CleaningTab.styles";

const FILTERS = ["submitted", "sent_back", "approved"] as const;
const ASSIGN = "assign";

/** Admin side of room cleaning: give rooms to staff, then watch each video and approve it or send it back. */
export function CleaningTab() {
  const list = useRoomCleanings();
  const [filter, setFilter] = useState<string>("submitted");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="video" role="status" message={ADMIN_TEXT.loading} />;

  const cleanings = list.data;
  const visible = cleanings.filter(({ data }) => filter === "all" || data.status === filter);

  return (
    <CleaningStack>
      <AdminToolbar>
        <FilterPills
          label={CLEANING_TEXT.filterLabel}
          options={[
            { value: ASSIGN, label: CLEANING_TEXT.assignView },
            ...FILTERS.map((value) => ({
              value: value as string,
              label: CLEANING_TEXT.statuses[value],
              count: cleanings.filter(({ data }) => data.status === value).length,
            })),
            { value: "all", label: CLEANING_TEXT.all, count: cleanings.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </AdminToolbar>
      {filter === ASSIGN ? (
        <AssignRooms cleanings={cleanings.map(({ data }) => data)} />
      ) : visible.length === 0 ? (
        <AdminStatePanel icon="video" message={CLEANING_TEXT.emptyFilter} />
      ) : (
        <CleaningGrid>
          {visible.map(({ data }) => (
            <CleaningCard key={data.id} cleaning={data} />
          ))}
        </CleaningGrid>
      )}
    </CleaningStack>
  );
}
