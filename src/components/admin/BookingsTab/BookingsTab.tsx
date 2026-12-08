"use client";

import { useState } from "react";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useBookings } from "@/hooks/admin/useAdminData";
import { BookingCard } from "./BookingCard";
import { BookingsGrid, BookingsStack } from "./BookingsTab.styles";
import { BOOKING_FILTER_OPTIONS } from "./bookings.utils";

export function BookingsTab() {
  const list = useBookings();
  const [filter, setFilter] = useState("all");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice>;
  if (list.data.length === 0) return <StatusNotice>{BOOKINGS_TEXT.empty}</StatusNotice>;

  const visibleBookings = list.data.filter((booking) => filter === "all" || booking.data.status === filter);

  return (
    <BookingsStack>
      <FilterPills
        label={BOOKINGS_TEXT.filterLabel}
        options={BOOKING_FILTER_OPTIONS}
        value={filter}
        onChange={setFilter}
      />
      {visibleBookings.length === 0 ? <StatusNotice>{BOOKINGS_TEXT.emptyFilter}</StatusNotice> : null}
      <BookingsGrid>
        {visibleBookings.map(({ data }) => (
          <BookingCard key={data.id} booking={data} />
        ))}
      </BookingsGrid>
    </BookingsStack>
  );
}
