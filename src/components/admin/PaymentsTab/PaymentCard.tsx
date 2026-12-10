import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { PAYMENTS_TEXT } from "@/content/admin/payments";
import { formatDateTime } from "@/utils/format";
import {
  PaymentAmountLabel,
  PaymentAmountRow,
  PaymentAmountValue,
  PaymentAvatar,
  PaymentBreakdownItem,
  PaymentBreakdownLabel,
  PaymentBreakdownValue,
  PaymentCardFrame,
  PaymentContextBox,
  PaymentFooter,
  PaymentGuestMeta,
  PaymentHeaderRow,
  PaymentIdentity,
  PaymentMetaLine,
  PaymentNotice,
  PaymentReference,
  PaymentRefundBreakdown,
  PaymentRoomRow,
  PaymentRoomTitle,
  PaymentStatusBadge,
  PaymentStripeCode,
  PaymentStripeLine,
  PaymentTimestamp,
} from "./PaymentsTab.styles";
import { PAYMENT_BADGE_VARIANT, type PaymentLedgerRow } from "./payments.utils";

function formatTimestampLine(row: PaymentLedgerRow): string {
  if (row.refundedAt) return PAYMENTS_TEXT.refundedOn(formatDateTime(row.refundedAt));
  if (row.paidAt) return PAYMENTS_TEXT.paidOn(formatDateTime(row.paidAt));
  return PAYMENTS_TEXT.createdOn(formatDateTime(row.createdAt));
}

function shortStripeId(id: string): string {
  return id.length > 18 ? `${id.slice(0, 12)}…${id.slice(-4)}` : id;
}

export function PaymentCard({ row }: { row: PaymentLedgerRow }) {
  const guestLabel = row.guestName || row.customerEmail || PAYMENTS_TEXT.guestFallback;
  const secondaryGuest = row.guestName && row.customerEmail ? `${row.guestName} · ${row.customerEmail}` : guestLabel;
  const initial = (row.guestName || row.customerEmail || "P").trim()[0] ?? "P";
  const mealPlanLabel = row.mealPlan ? PAYMENTS_TEXT.mealPlans[row.mealPlan] ?? row.mealPlan : "";
  const hasStayContext = Boolean(row.roomName || row.roomNumber || row.checkIn);
  const showRefundBreakdown =
    row.badgeKey === "refunded" || row.badgeKey === "partially_refunded" || row.refundedLKR > 0;

  return (
    <PaymentCardFrame>
      <PaymentHeaderRow>
        <PaymentIdentity>
          <PaymentAvatar aria-hidden="true">{initial}</PaymentAvatar>
          <div className="min-w-0">
            <PaymentReference>{row.reference}</PaymentReference>
            <PaymentGuestMeta title={secondaryGuest}>{secondaryGuest}</PaymentGuestMeta>
          </div>
        </PaymentIdentity>
        <PaymentStatusBadge variant={PAYMENT_BADGE_VARIANT[row.badgeKey]} size="xs">
          {PAYMENTS_TEXT.badges[row.badgeKey]}
        </PaymentStatusBadge>
      </PaymentHeaderRow>

      <PaymentContextBox>
        {hasStayContext ? (
          <>
            {row.roomName || row.roomNumber ? (
              <PaymentRoomRow>
                <PaymentRoomTitle>
                  <Icon name="bed" size={15} strokeWidth={2} className="shrink-0 text-brand" />
                  <span>{PAYMENTS_TEXT.room(row.roomNumber, row.roomName)}</span>
                </PaymentRoomTitle>
                {mealPlanLabel ? (
                  <Badge variant="brand" size="xs">
                    {mealPlanLabel}
                  </Badge>
                ) : null}
              </PaymentRoomRow>
            ) : null}
            {row.checkIn && row.checkOut ? (
              <PaymentMetaLine>
                <Icon name="calendarCheck" size={14} strokeWidth={2} className="shrink-0 text-brand" />
                <span>{PAYMENTS_TEXT.stay(row.checkIn, row.checkOut, row.nights)}</span>
              </PaymentMetaLine>
            ) : null}
          </>
        ) : null}
        <PaymentStripeLine>
          <Icon name="creditCard" size={13} strokeWidth={2} className="shrink-0 text-brand" />
          <span className="capitalize">{PAYMENTS_TEXT.paymentMethod(row.paymentMethodTypes)}</span>
          {row.paymentIntentId ? <PaymentStripeCode title={row.paymentIntentId}>{shortStripeId(row.paymentIntentId)}</PaymentStripeCode> : null}
          {row.refundId ? <PaymentStripeCode title={row.refundId}>{shortStripeId(row.refundId)}</PaymentStripeCode> : null}
        </PaymentStripeLine>
      </PaymentContextBox>

      <PaymentFooter>
        {showRefundBreakdown ? (
          <PaymentRefundBreakdown>
            <PaymentBreakdownItem>
              <PaymentBreakdownLabel>{PAYMENTS_TEXT.chargedLabel}</PaymentBreakdownLabel>
              <PaymentBreakdownValue>{PAYMENTS_TEXT.amount(row.amountPaidLKR || row.amountLKR)}</PaymentBreakdownValue>
            </PaymentBreakdownItem>
            <PaymentBreakdownItem>
              <PaymentBreakdownLabel>{PAYMENTS_TEXT.refundedLabel}</PaymentBreakdownLabel>
              <PaymentBreakdownValue $tone="danger">−{PAYMENTS_TEXT.amount(row.refundedLKR)}</PaymentBreakdownValue>
            </PaymentBreakdownItem>
            <PaymentBreakdownItem>
              <PaymentBreakdownLabel>{PAYMENTS_TEXT.netKeptLabel}</PaymentBreakdownLabel>
              <PaymentBreakdownValue $tone="ok">{PAYMENTS_TEXT.amount(row.netLKR)}</PaymentBreakdownValue>
            </PaymentBreakdownItem>
          </PaymentRefundBreakdown>
        ) : (
          <PaymentAmountRow>
            <PaymentAmountLabel>
              {row.badgeKey === "pending"
                ? PAYMENTS_TEXT.dueLabel
                : row.badgeKey === "expired"
                  ? PAYMENTS_TEXT.unpaidLabel
                  : PAYMENTS_TEXT.receivedLabel}
            </PaymentAmountLabel>
            <PaymentAmountValue
              $tone={
                row.badgeKey === "completed"
                  ? "ok"
                  : row.badgeKey === "expired"
                    ? "muted"
                    : row.badgeKey === "refund_failed" || row.badgeKey === "mismatch"
                      ? "danger"
                      : "brand"
              }
            >
              {PAYMENTS_TEXT.amount(row.amountPaidLKR > 0 ? row.amountPaidLKR : row.amountLKR)}
            </PaymentAmountValue>
          </PaymentAmountRow>
        )}

        {row.badgeKey === "refund_failed" ? (
          <PaymentNotice $danger>{PAYMENTS_TEXT.refundFailedAlert}</PaymentNotice>
        ) : row.badgeKey === "mismatch" ? (
          <PaymentNotice $danger>
            {PAYMENTS_TEXT.mismatchAlert(PAYMENTS_TEXT.amount(row.amountLKR), PAYMENTS_TEXT.amount(row.amountPaidLKR))}
          </PaymentNotice>
        ) : row.badgeKey === "pending" && row.expiresAt ? (
          <PaymentNotice>{PAYMENTS_TEXT.expiresAt(formatDateTime(row.expiresAt))}</PaymentNotice>
        ) : row.badgeKey === "completed" && row.checkOut ? (
          <PaymentNotice>{PAYMENTS_TEXT.completedOn(row.checkOut)}</PaymentNotice>
        ) : row.badgeKey === "expired" ? (
          <PaymentNotice>{PAYMENTS_TEXT.expiredNote}</PaymentNotice>
        ) : null}

        <PaymentTimestamp>{formatTimestampLine(row)}</PaymentTimestamp>
      </PaymentFooter>
    </PaymentCardFrame>
  );
}
