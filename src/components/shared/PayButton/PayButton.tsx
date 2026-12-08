"use client";

import { CHAT_TEXT } from "@/content/chat";
import { useIsExpired } from "@/hooks/useIsExpired";
import { formatTime } from "@/utils/format";
import { PayActionLink, PayStatusPill, PayWrapper } from "./PayButton.styles";
import type { PayButtonProps } from "./PayButton.types";

/**
 * Renders the payment control inside a chat message:
 * - "Payment done" badge when paid
 * - "Payment link expired" when elapsed or closed
 * - "Pay now" Stripe Checkout button (or waiting badge in readOnly staff view)
 */
export function PayButton({ payment, readOnly = false }: PayButtonProps) {
  const expiresAtMs = Date.parse(payment.expiresAt);
  const pastDeadline = useIsExpired(expiresAtMs);
  const formattedTime = formatTime(expiresAtMs);

  if (payment.status === "paid") {
    return <PayStatusPill $tone="brand">✓ {CHAT_TEXT.payDone}</PayStatusPill>;
  }

  const expired = pastDeadline || payment.status === "closed";

  return (
    <PayWrapper>
      {expired ? (
        <PayStatusPill>{CHAT_TEXT.payExpired}</PayStatusPill>
      ) : readOnly ? (
        <PayStatusPill>{CHAT_TEXT.payWaiting(formattedTime)}</PayStatusPill>
      ) : (
        <PayActionLink href={payment.url} target="_blank" rel="noopener noreferrer">
          {CHAT_TEXT.payNow}
        </PayActionLink>
      )}
      {!readOnly ? (
        <span>{expired ? CHAT_TEXT.payNote : `${CHAT_TEXT.payExpires(formattedTime)}. ${CHAT_TEXT.payNote}.`}</span>
      ) : null}
    </PayWrapper>
  );
}
