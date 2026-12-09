"use client";

import { useState } from "react";
import {
  AdminSearchInput,
  AdminStatCard,
  AdminStatePanel,
  AdminStatsGrid,
  AdminToolbar,
} from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { ADMIN_TEXT } from "@/content/admin/common";
import { DINING_TEXT } from "@/content/admin/dining";
import { useDiningRequests } from "@/hooks/admin/useAdminData";
import { DiningCard } from "./DiningCard";
import { DiningGrid, DiningStack } from "./DiningTab.styles";
import { DINING_FILTER_OPTIONS } from "./dining.utils";

export function DiningTab() {
  const list = useDiningRequests();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="dining" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="dining" message={DINING_TEXT.empty} />;

  const newCount = list.data.filter(({ data }) => data.status === "requested").length;
  const servedCount = list.data.filter(({ data }) => data.status === "served").length;
  const roomServiceCount = list.data.filter(({ data }) => data.service === "room" && data.status !== "cancelled").length;

  const filterOptions = DINING_FILTER_OPTIONS.map((option) => ({
    ...option,
    count:
      option.value === "all"
        ? list.data!.length
        : list.data!.filter(({ data }) => data.status === option.value).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleRequests = list.data.filter(({ data }) => {
    if (filter !== "all" && data.status !== filter) return false;
    if (!query) return true;
    return (
      data.reference.toLowerCase().includes(query) ||
      data.guestName.toLowerCase().includes(query) ||
      data.roomNumber.toLowerCase().includes(query) ||
      data.meal.toLowerCase().includes(query) ||
      data.items.some((item) => item.name.toLowerCase().includes(query))
    );
  });

  return (
    <DiningStack>
      <AdminStatsGrid>
        <AdminStatCard icon="dining" value={list.data.length} label={DINING_TEXT.statTotal} tone="brand" />
        <AdminStatCard
          icon="bell"
          value={newCount}
          label={DINING_TEXT.statNew}
          tone={newCount > 0 ? "warning" : "ok"}
        />
        <AdminStatCard icon="check" value={servedCount} label={DINING_TEXT.statServed} tone="ok" />
        <AdminStatCard icon="bed" value={roomServiceCount} label={DINING_TEXT.statRoomService} tone="brand" />
      </AdminStatsGrid>

      <AdminToolbar>
        <FilterPills
          label={DINING_TEXT.filterLabel}
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
        <AdminSearchInput
          value={search}
          placeholder={DINING_TEXT.searchPlaceholder}
          ariaLabel={DINING_TEXT.searchLabel}
          onChange={setSearch}
        />
      </AdminToolbar>

      {visibleRequests.length === 0 ? (
        <AdminStatePanel icon="dining" message={DINING_TEXT.emptyFilter} />
      ) : (
        <DiningGrid>
          {visibleRequests.map(({ data }) => (
            <li key={data.id}>
              <DiningCard request={data} />
            </li>
          ))}
        </DiningGrid>
      )}
    </DiningStack>
  );
}
