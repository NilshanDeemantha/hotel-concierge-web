"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AdminSearchInput,
  AdminStatCard,
  AdminStatePanel,
  AdminStatsGrid,
  AdminToolbar,
} from "@/components/admin/AdminPrimitives";
import { resolveBookingStatus } from "@/components/admin/BookingsTab/bookings.utils";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills, type FilterOption } from "@/components/ui/FilterPills";
import { ADMIN_TEXT, ROOM_SERVICE_TEXT } from "@/content/admin/common";
import { useBookings } from "@/hooks/admin/useAdminData";
import type { BookingData } from "@/types/admin";
import { dateKey } from "@/utils/calendar";
import { formatCurrency } from "@/utils/format";
import { RoomServiceGrid, RoomServiceStack } from "./RoomServiceBookingsTab.styles";
import { RoomServiceCard } from "./RoomServiceCard";
import { RoomServiceChargesModal } from "./RoomServiceChargesModal";

const subscribeNoop = () => () => {};
const getClientToday = () => dateKey(new Date());
const getServerToday = () => "";

const FILTER_KEYS = ["checked_in", "all", "confirmed", "checked_out"] as const;

export function RoomServiceBookingsTab() {
  const list = useBookings();
  const todayIso = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);
  const [filter, setFilter] = useState<string>("checked_in");
  const [search, setSearch] = useState("");
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="bell" role="status" message={ADMIN_TEXT.loading} />;

  // Exclude unpaid/cancelled reservations from Room Service operations so staff focus on real stays.
  const operationalBookings = list.data
    .map(({ data }) => data)
    .filter((b) => b.status !== "cancelled" && b.status !== "payment_pending")
    .sort((a, b) => {
      const rank = (s: string) => (s === "checked_in" ? 0 : s === "confirmed" ? 1 : 2);
      return (
        rank(resolveBookingStatus(a, todayIso)) - rank(resolveBookingStatus(b, todayIso)) ||
        a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true })
      );
    });

  const inHouseBookings = operationalBookings.filter((b) => b.status === "checked_in");
  const roomsWithChargesCount = inHouseBookings.filter((b) => b.folioItems.length > 0).length;
  const unbilledChargesLKR = inHouseBookings.reduce(
    (sum, b) =>
      sum + b.folioItems.filter((item) => !item.paid).reduce((itemSum, item) => itemSum + item.totalLKR, 0),
    0,
  );
  const arrivingCount = operationalBookings.filter(
    (b) => resolveBookingStatus(b, todayIso) === "confirmed",
  ).length;

  const filterOptions: FilterOption[] = FILTER_KEYS.map((value) => ({
    value,
    label: ROOM_SERVICE_TEXT.filters[value] ?? value,
    count:
      value === "all"
        ? operationalBookings.length
        : operationalBookings.filter((b) => resolveBookingStatus(b, todayIso) === value).length,
  }));

  const query = search.trim().toLowerCase();
  const visible = operationalBookings.filter((b) => {
    const status = resolveBookingStatus(b, todayIso);
    if (filter !== "all" && status !== filter) return false;
    if (!query) return true;
    const regName = b.checkInRegistration?.primaryGuestName.toLowerCase() ?? "";
    return (
      b.roomNumber.toLowerCase().includes(query) ||
      b.roomName.toLowerCase().includes(query) ||
      b.roomType.toLowerCase().includes(query) ||
      b.reference.toLowerCase().includes(query) ||
      b.guestName.toLowerCase().includes(query) ||
      regName.includes(query)
    );
  });

  const activeBooking: BookingData | undefined = activeBookingId
    ? operationalBookings.find((b) => b.id === activeBookingId)
    : undefined;

  return (
    <RoomServiceStack>
      <AdminStatsGrid>
        <AdminStatCard icon="key" value={inHouseBookings.length} label={ROOM_SERVICE_TEXT.statInHouse} tone="accent" />
        <AdminStatCard
          icon="bell"
          value={roomsWithChargesCount}
          label={ROOM_SERVICE_TEXT.statWithCharges}
          tone="brand"
        />
        <AdminStatCard
          icon="receipt"
          value={formatCurrency(unbilledChargesLKR)}
          label={ROOM_SERVICE_TEXT.statUnbilledTotal}
          tone={unbilledChargesLKR > 0 ? "warning" : "ok"}
          compactValue
        />
        <AdminStatCard icon="sparkles" value={arrivingCount} label={ROOM_SERVICE_TEXT.statArriving} tone="brand" />
      </AdminStatsGrid>

      <AdminToolbar $stacked>
        <FilterPills
          label={ROOM_SERVICE_TEXT.filterLabel}
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
        <AdminSearchInput
          value={search}
          placeholder={ROOM_SERVICE_TEXT.searchPlaceholder}
          ariaLabel={ROOM_SERVICE_TEXT.searchLabel}
          onChange={setSearch}
          fullWidth
        />
      </AdminToolbar>

      {visible.length === 0 ? (
        <AdminStatePanel
          icon="bell"
          message={
            filter === "checked_in" && !query ? ROOM_SERVICE_TEXT.emptyInHouse : ROOM_SERVICE_TEXT.emptyFilter
          }
        />
      ) : (
        <RoomServiceGrid>
          {visible.map((booking) => (
            <RoomServiceCard
              key={booking.id}
              booking={booking}
              todayIso={todayIso}
              onManageCharges={(target) => setActiveBookingId(target.id)}
            />
          ))}
        </RoomServiceGrid>
      )}

      {activeBooking ? (
        <RoomServiceChargesModal booking={activeBooking} onClose={() => setActiveBookingId(null)} />
      ) : null}
    </RoomServiceStack>
  );
}
