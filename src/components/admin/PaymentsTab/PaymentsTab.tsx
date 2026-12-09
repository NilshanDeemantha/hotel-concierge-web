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
import { ADMIN_TEXT } from "@/content/admin/common";
import { PAYMENTS_TEXT } from "@/content/admin/payments";
import { useBookings, usePayments } from "@/hooks/admin/useAdminData";
import { dateKey } from "@/utils/calendar";
import { PaymentCard } from "./PaymentCard";
import { PaymentsGrid, PaymentsStack } from "./PaymentsTab.styles";
import {
  PAYMENT_FILTER_OPTIONS,
  buildPaymentLedger,
  matchesPaymentDateRange,
  summarizePayments,
} from "./payments.utils";

const subscribeNoop = () => () => {};
const getClientToday = () => dateKey(new Date());
const getServerToday = () => "";

export function PaymentsTab() {
  const payments = usePayments();
  const bookings = useBookings();
  const todayIso = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const retryAll = () => {
    payments.retry();
    bookings.retry();
  };

  if (payments.error) return <LoadError message={payments.error} onRetry={retryAll} />;
  if (bookings.error) return <LoadError message={bookings.error} onRetry={retryAll} />;
  if (!payments.data || !bookings.data) {
    return <AdminStatePanel icon="creditCard" role="status" message={ADMIN_TEXT.loading} />;
  }

  const allRows = buildPaymentLedger(
    payments.data.map((item) => item.data),
    bookings.data.map((item) => item.data),
    todayIso,
  );
  if (allRows.length === 0) return <AdminStatePanel icon="creditCard" message={PAYMENTS_TEXT.empty} />;

  const dateScoped = allRows.filter((row) => matchesPaymentDateRange(row, fromDate, toDate));
  const summary = summarizePayments(dateScoped);

  const filterOptions = PAYMENT_FILTER_OPTIONS.map((option) => ({
    ...option,
    count:
      option.value === "all"
        ? dateScoped.length
        : dateScoped.filter((row) => row.category === option.value).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleRows = dateScoped.filter((row) => {
    if (filter !== "all" && row.category !== filter) return false;
    if (!query) return true;
    return (
      row.reference.toLowerCase().includes(query) ||
      row.guestName.toLowerCase().includes(query) ||
      row.customerEmail.toLowerCase().includes(query) ||
      row.roomNumber.toLowerCase().includes(query) ||
      row.roomName.toLowerCase().includes(query) ||
      row.paymentIntentId.toLowerCase().includes(query) ||
      row.refundId.toLowerCase().includes(query)
    );
  });

  const netHint =
    summary.totalRefundedLKR > 0
      ? PAYMENTS_TEXT.statGrossHint(summary.paidCount, PAYMENTS_TEXT.amount(summary.grossReceivedLKR))
      : PAYMENTS_TEXT.statCountHint(summary.paidCount, "payment");

  const refundHint =
    summary.refundFailedCount > 0
      ? PAYMENTS_TEXT.statRefundAlertHint(summary.refundCount, summary.refundFailedCount)
      : PAYMENTS_TEXT.statCountHint(summary.refundCount, "refund");

  return (
    <PaymentsStack>
      <AdminStatsGrid $columns={5}>
        <AdminStatCard
          icon="creditCard"
          value={PAYMENTS_TEXT.amount(summary.netReceivedLKR)}
          label={PAYMENTS_TEXT.statNetReceived}
          hint={netHint}
          tone="brand"
          compactValue
        />
        <AdminStatCard
          icon="check"
          value={PAYMENTS_TEXT.amount(summary.completedLKR)}
          label={PAYMENTS_TEXT.statCompleted}
          hint={PAYMENTS_TEXT.statCountHint(summary.completedCount, "stay")}
          tone="ok"
          compactValue
        />
        <AdminStatCard
          icon="sparkles"
          value={PAYMENTS_TEXT.amount(summary.upcomingLKR)}
          label={PAYMENTS_TEXT.statUpcoming}
          hint={PAYMENTS_TEXT.statCountHint(summary.upcomingCount, "stay")}
          tone="brand"
          compactValue
        />
        <AdminStatCard
          icon="clock"
          value={PAYMENTS_TEXT.amount(summary.pendingLKR)}
          label={PAYMENTS_TEXT.statPending}
          hint={PAYMENTS_TEXT.statCountHint(summary.pendingCount, "pending link")}
          tone={summary.pendingCount > 0 ? "warning" : "brand"}
          compactValue
        />
        <AdminStatCard
          icon="arrowLeft"
          value={PAYMENTS_TEXT.amount(summary.totalRefundedLKR)}
          label={PAYMENTS_TEXT.statRefunds}
          hint={refundHint}
          tone={summary.refundFailedCount > 0 ? "danger" : summary.totalRefundedLKR > 0 ? "accent" : "brand"}
          compactValue
        />
      </AdminStatsGrid>

      <AdminDateRangeFilter
        label={PAYMENTS_TEXT.dateFilterLabel}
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
          label={PAYMENTS_TEXT.filterLabel}
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
        <AdminSearchInput
          value={search}
          placeholder={PAYMENTS_TEXT.searchPlaceholder}
          ariaLabel={PAYMENTS_TEXT.searchLabel}
          onChange={setSearch}
          fullWidth
        />
      </AdminToolbar>

      {visibleRows.length === 0 ? (
        <AdminStatePanel icon="creditCard" message={PAYMENTS_TEXT.emptyFilter} />
      ) : (
        <PaymentsGrid>
          {visibleRows.map((row) => (
            <PaymentCard key={row.id} row={row} />
          ))}
        </PaymentsGrid>
      )}
    </PaymentsStack>
  );
}
