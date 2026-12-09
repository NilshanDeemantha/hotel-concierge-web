"use client";

import { useEffect, useState } from "react";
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
import { DINING_FILTER_OPTIONS, resolveDiningStage } from "./dining.utils";

const CLOCK_TICK_MS = 15_000;

export function DiningTab() {
  const list = useDiningRequests();
  const [filter, setFilter] = useState("waiting");
  const [search, setSearch] = useState("");
  const [nowMs, setNowMs] = useState(0);

  // Refresh the kitchen clock every 15s so Upcoming -> Waiting to prepare transitions stay live.
  useEffect(() => {
    const sync = () => setNowMs(Date.now());
    const init = setTimeout(sync, 0);
    const timer = setInterval(sync, CLOCK_TICK_MS);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="dining" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="dining" message={DINING_TEXT.empty} />;

  const waitingCount = list.data.filter(({ data }) => resolveDiningStage(data, nowMs) === "waiting").length;
  const preparingCount = list.data.filter(({ data }) => resolveDiningStage(data, nowMs) === "preparing").length;
  const upcomingCount = list.data.filter(({ data }) => resolveDiningStage(data, nowMs) === "upcoming").length;
  const completedCount = list.data.filter(({ data }) => resolveDiningStage(data, nowMs) === "completed").length;

  const filterOptions = DINING_FILTER_OPTIONS.map((option) => ({
    ...option,
    count:
      option.value === "all"
        ? list.data!.length
        : list.data!.filter(({ data }) => resolveDiningStage(data, nowMs) === option.value).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleRequests = list.data.filter(({ data }) => {
    if (filter !== "all" && resolveDiningStage(data, nowMs) !== filter) return false;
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
        <AdminStatCard
          icon="bell"
          value={waitingCount}
          label={DINING_TEXT.statWaiting}
          tone={waitingCount > 0 ? "warning" : "brand"}
        />
        <AdminStatCard
          icon="cooking"
          value={preparingCount}
          label={DINING_TEXT.statPreparing}
          tone={preparingCount > 0 ? "accent" : "brand"}
        />
        <AdminStatCard icon="clock" value={upcomingCount} label={DINING_TEXT.statUpcoming} tone="brand" />
        <AdminStatCard icon="check" value={completedCount} label={DINING_TEXT.statCompleted} tone="ok" />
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
              <DiningCard request={data} nowMs={nowMs} />
            </li>
          ))}
        </DiningGrid>
      )}
    </DiningStack>
  );
}
