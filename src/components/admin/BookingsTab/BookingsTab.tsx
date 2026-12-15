"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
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
import { useBookings, useDiningRequests } from "@/hooks/admin/useAdminData";
import type { BookingData } from "@/types/admin";
import { dateKey } from "@/utils/calendar";
import { BookingCard } from "./BookingCard";
import { BookingsGrid, BookingsStack } from "./BookingsTab.styles";
import {
  BOOKING_FILTER_OPTIONS,
  evaluateBookingDiningOrders,
  matchesBookingDateRange,
  resolveBookingStatus,
} from "./bookings.utils";
import { CheckInModal } from "./CheckInModal";
import { FolioCheckoutModal, type FolioModalMode } from "./FolioCheckoutModal";

const subscribeNoop = () => () => {};
const getClientToday = () => dateKey(new Date());
const getServerToday = () => "";

export function BookingsTab() {
  const list = useBookings();
  const diningList = useDiningRequests();
  const todayIso = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [checkInTargetId, setCheckInTargetId] = useState<string | null>(null);
  const [folioTarget, setFolioTarget] = useState<{ bookingId: string; mode: FolioModalMode } | null>(null);

  const allDiningData = useMemo(
    () => (diningList.data ? diningList.data.map((item) => item.data) : []),
    [diningList.data],
  );

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="calendarCheck" role="status" message={ADMIN_TEXT.loading} />;
  if (list.data.length === 0) return <AdminStatePanel icon="calendarCheck" message={BOOKINGS_TEXT.empty} />;

  const allBookings = list.data.map(({ data }) => data);
  const dateScoped = allBookings.filter((data) => matchesBookingDateRange(data, fromDate, toDate));
  const inHouseCount = dateScoped.filter((data) => resolveBookingStatus(data, todayIso) === "checked_in").length;
  const confirmedCount = dateScoped.filter((data) => resolveBookingStatus(data, todayIso) === "confirmed").length;
  const checkedOutCount = dateScoped.filter((data) => resolveBookingStatus(data, todayIso) === "checked_out").length;
  const pendingCount = dateScoped.filter((data) => resolveBookingStatus(data, todayIso) === "payment_pending").length;

  const filterOptions = BOOKING_FILTER_OPTIONS.map((option) => ({
    ...option,
    count:
      option.value === "all"
        ? dateScoped.length
        : dateScoped.filter((data) => resolveBookingStatus(data, todayIso) === option.value).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleBookings = dateScoped.filter((data) => {
    const status = resolveBookingStatus(data, todayIso);
    if (filter !== "all" && status !== filter) return false;
    if (!query) return true;
    const regName = data.checkInRegistration?.primaryGuestName.toLowerCase() ?? "";
    const regId = data.checkInRegistration?.idNumber.toLowerCase() ?? "";
    const anyAdultMatch =
      data.checkInRegistration?.adultGuests.some(
        (g) => g.fullName.toLowerCase().includes(query) || g.idNumber.toLowerCase().includes(query),
      ) ?? false;
    return (
      data.reference.toLowerCase().includes(query) ||
      data.guestName.toLowerCase().includes(query) ||
      regName.includes(query) ||
      regId.includes(query) ||
      anyAdultMatch ||
      data.roomNumber.toLowerCase().includes(query) ||
      data.roomType.toLowerCase().includes(query)
    );
  });

  const activeCheckInBooking: BookingData | undefined = checkInTargetId
    ? allBookings.find((b) => b.id === checkInTargetId)
    : undefined;
  const activeFolioBooking: BookingData | undefined = folioTarget
    ? allBookings.find((b) => b.id === folioTarget.bookingId)
    : undefined;

  return (
    <BookingsStack>
      <AdminStatsGrid $columns={5}>
        <AdminStatCard icon="calendarCheck" value={dateScoped.length} label={BOOKINGS_TEXT.statTotal} tone="brand" />
        <AdminStatCard icon="key" value={inHouseCount} label={BOOKINGS_TEXT.statInHouse} tone="accent" />
        <AdminStatCard icon="sparkles" value={confirmedCount} label={BOOKINGS_TEXT.statConfirmed} tone="brand" />
        <AdminStatCard icon="check" value={checkedOutCount} label={BOOKINGS_TEXT.statCompleted} tone="ok" />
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
          {visibleBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              diningSummary={evaluateBookingDiningOrders(booking, allDiningData)}
              todayIso={todayIso}
              onCheckIn={(target) => setCheckInTargetId(target.id)}
              onOpenFolio={(target, mode) => setFolioTarget({ bookingId: target.id, mode })}
            />
          ))}
        </BookingsGrid>
      )}

      {activeCheckInBooking ? (
        <CheckInModal
          booking={activeCheckInBooking}
          todayIso={todayIso}
          onClose={() => setCheckInTargetId(null)}
        />
      ) : null}

      {activeFolioBooking && folioTarget ? (
        <FolioCheckoutModal
          booking={activeFolioBooking}
          mode={folioTarget.mode}
          diningSummary={evaluateBookingDiningOrders(activeFolioBooking, allDiningData)}
          todayIso={todayIso}
          onClose={() => setFolioTarget(null)}
        />
      ) : null}
    </BookingsStack>
  );
}
