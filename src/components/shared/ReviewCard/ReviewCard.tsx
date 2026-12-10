"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { Icon } from "@/components/ui/Icon";
import { REVIEW_TEXT } from "@/content/review";
import { formatReviewRoomSummary, formatStarGlyphs } from "@/utils/review-draft";
import {
  ReviewActionButton,
  ReviewCardBox,
  ReviewCardEyebrow,
  ReviewCardHeader,
  ReviewCardNote,
  ReviewCardRef,
  ReviewCardSummary,
  ReviewExternalLink,
  ReviewSecondaryButton,
  ReviewStatusPill,
} from "./ReviewCard.styles";
import type { ReviewCardProps } from "./ReviewCard.types";
import { ReviewModal } from "./ReviewModal";

/**
 * Renders the check-out Google review invite inside a chat message:
 * - "Add Google Review" trigger button (opens ReviewModal) while pending
 * - "Google review ready · ★★★★★" badge with quick copy & open link once submitted
 * - Read-only status pill inside the staff conversation thread
 */
export function ReviewCard({ review, readOnly = false }: ReviewCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const roomSummary = formatReviewRoomSummary(review);

  const handleCopyAndOpen = async () => {
    if (review.reviewText && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(review.reviewText);
        toast.success(REVIEW_TEXT.cardCopiedToast);
      } catch {
        // Clipboard permission can be unavailable; still open Google Maps below.
      }
    }
    window.open(review.googleReviewUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <ReviewCardBox>
        <ReviewCardHeader>
          <ReviewCardEyebrow>
            <Icon name="star" size={13} strokeWidth={2} fill="currentColor" />
            <span>{REVIEW_TEXT.cardEyebrow}</span>
          </ReviewCardEyebrow>
          {review.reference ? <ReviewCardRef>{review.reference}</ReviewCardRef> : null}
        </ReviewCardHeader>

        {review.status === "submitted" ? (
          <>
            <ReviewStatusPill $tone="brand">
              <span>✓ {REVIEW_TEXT.cardSubmittedBadge(review.stars)}</span>
              {review.stars ? <span aria-hidden="true">{formatStarGlyphs(review.stars)}</span> : null}
            </ReviewStatusPill>

            {!readOnly ? (
              review.reviewText ? (
                <ReviewSecondaryButton type="button" onClick={() => void handleCopyAndOpen()}>
                  <Icon name="copy" size={15} strokeWidth={2.1} />
                  <span>{REVIEW_TEXT.cardCopyAndOpen}</span>
                  <Icon name="externalLink" size={14} strokeWidth={2.1} />
                </ReviewSecondaryButton>
              ) : (
                <ReviewExternalLink
                  href={review.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{REVIEW_TEXT.cardOpenGoogleMaps}</span>
                  <Icon name="externalLink" size={14} strokeWidth={2.1} />
                </ReviewExternalLink>
              )
            ) : null}
          </>
        ) : (
          <>
            <ReviewCardSummary>
              {roomSummary}
              {review.mealPlan ? ` · ${review.mealPlan}` : ""}
            </ReviewCardSummary>

            {readOnly ? (
              <ReviewStatusPill>{REVIEW_TEXT.cardWaitingAdmin}</ReviewStatusPill>
            ) : (
              <>
                <ReviewCardNote>{REVIEW_TEXT.cardPendingNote}</ReviewCardNote>
                <ReviewActionButton type="button" onClick={() => setModalOpen(true)}>
                  <Icon name="star" size={16} strokeWidth={2} fill="currentColor" />
                  <span>{REVIEW_TEXT.cardActionCta}</span>
                </ReviewActionButton>
              </>
            )}
          </>
        )}
      </ReviewCardBox>

      {modalOpen ? <ReviewModal review={review} onClose={() => setModalOpen(false)} /> : null}
    </>
  );
}
