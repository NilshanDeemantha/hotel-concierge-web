"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AdminDateRangeFilter,
  AdminSearchInput,
  AdminStatCard,
  AdminStatePanel,
  AdminStatsGrid,
  AdminToolbar,
} from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useBookings } from "@/hooks/admin/useAdminData";
import { dateKey } from "@/utils/calendar";
import { BookingCard } from "./BookingCard";
import { BookingsGrid, BookingsStack } from "./BookingsTab.styles";
import {
  BOOKING_FILTER_OPTIONS,
  matchesBookingDateRange,
  resolveBookingStatus,
} from "./bookings.utils";

const subscribeNoop = () => () => {};
const getClientToday = () => dateKey(new Date());
const getServerToday = () => "";

export function BookingsTab() {
  const list = useBookings();
  const todayIso = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="calendarCheck" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="calendarCheck" message={BOOKINGS_TEXT.empty} />;

  const dateScoped = list.data.filter(({ data }) => matchesBookingDateRange(data, fromDate, toDate));
  const confirmedCount = dateScoped.filter(({ data }) => resolveBookingStatus(data, todayIso) === "confirmed").length;
  const completedCount = dateScoped.filter(({ data }) => resolveBookingStatus(data, todayIso) === "completed").length;
  const pendingCount = dateScoped.filter(({ data }) => resolveBookingStatus(data, todayIso) === "payment_pending").length;

  const filterOptions = BOOKING_FILTER_OPTIONS.map((option) => ({
    ...option,
    count:
      option.value === "all"
        ? dateScoped.length
        : dateScoped.filter(({ data }) => resolveBookingStatus(data, todayIso) === option.value).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleBookings = dateScoped.filter(({ data }) => {
    const status = resolveBookingStatus(data, todayIso);
    if (filter !== "all" && status !== filter) return false;
    if (!query) return true;
    return (
      data.reference.toLowerCase().includes(query) ||
      data.guestName.toLowerCase().includes(query) ||
      data.roomNumber.toLowerCase().includes(query) ||
      data.roomType.toLowerCase().includes(query)
    );
  });

  return (
    <BookingsStack>
      <AdminStatsGrid>
        <AdminStatCard icon="calendarCheck" value={dateScoped.length} label={BOOKINGS_TEXT.statTotal} tone="brand" />
        <AdminStatCard icon="sparkles" value={confirmedCount} label={BOOKINGS_TEXT.statConfirmed} tone="brand" />
        <AdminStatCard icon="check" value={completedCount} label={BOOKINGS_TEXT.statCompleted} tone="ok" />
        <AdminStatCard
          icon="clock"
          value={pendingCount}
          label={BOOKINGS_TEXT.statPending}
          tone={pendingCount > 0 ? "warning" : "brand"}
        />
      </AdminStatsGrid>

      <AdminDateRangeFilter
        label={BOOKINGS_TEXT.dateFilterLabel}
        from={fromDate}
        to={toDate}
        onFromChange={setFromDate}
        onToChange={setToDate}
        onClear={() => {
          setFromDate("");
          setToDate("");
        }}
      />

      <AdminToolbar $stacked>
        <FilterPills
          label={BOOKINGS_TEXT.filterLabel}
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
        <AdminSearchInput
          value={search}
          placeholder={BOOKINGS_TEXT.searchPlaceholder}
          ariaLabel={BOOKINGS_TEXT.searchLabel}
          onChange={setSearch}
          fullWidth
        />
      </AdminToolbar>

      {visibleBookings.length === 0 ? (
        <AdminStatePanel icon="calendarCheck" message={BOOKINGS_TEXT.emptyFilter} />
      ) : (
        <BookingsGrid>
          {visibleBookings.map(({ data }) => (
            <BookingCard key={data.id} booking={data} todayIso={todayIso} />
          ))}
        </BookingsGrid>
      )}
    </BookingsStack>
  );
}
