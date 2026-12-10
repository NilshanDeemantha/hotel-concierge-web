"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { REVIEW_CATEGORIES, REVIEW_LIMITS } from "@/constants/domain";
import { REVIEW_TEXT } from "@/content/review";
import { submitGuestReview } from "@/services/review.service";
import type { ChatReview, ReviewCategory, ReviewOption, ReviewRatings } from "@/types/chat";
import { getErrorMessage } from "@/utils/errors";
import { composeGoogleReviewMessage } from "@/utils/review-draft";

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export type SubmittedHandoff = {
  stars: number;
  message: string;
  googleReviewUrl: string;
  copied: boolean;
};

/** Interactive state & submission orchestration for the Google review modal. */
export function useReviewModal(review: ChatReview) {
  const [stars, setStars] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [ratings, setRatings] = useState<Partial<Record<ReviewCategory, ReviewOption>>>({});
  const [note, setNote] = useState("");
  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const [acknowledgedGoogleReview, setAcknowledgedGoogleReview] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [handoff, setHandoff] = useState<SubmittedHandoff | null>(null);
  const [justCopied, setJustCopied] = useState(false);

  const autoMessage = useMemo(
    () => composeGoogleReviewMessage(review, { stars, ratings, note }),
    [review, stars, ratings, note],
  );

  const message = customMessage ?? autoMessage;
  const isCustomMessage = customMessage !== null;

  const ratedCount = useMemo(
    () => REVIEW_CATEGORIES.filter((category) => Boolean(ratings[category])).length,
    [ratings],
  );

  const selectRating = useCallback((category: ReviewCategory, option: ReviewOption) => {
    setRatings((prev) => ({ ...prev, [category]: option }));
    setError("");
  }, []);

  const selectStars = useCallback((value: number) => {
    setStars(value);
    setError("");
  }, []);

  const updateNote = useCallback((value: string) => {
    setNote(value.slice(0, REVIEW_LIMITS.maxNoteChars));
  }, []);

  const updateMessage = useCallback((value: string) => {
    setCustomMessage(value.slice(0, REVIEW_LIMITS.maxMessageChars));
    setError("");
  }, []);

  const resetMessageToAuto = useCallback(() => {
    setCustomMessage(null);
  }, []);

  const copyHandoffText = useCallback(async () => {
    if (!handoff) return;
    const ok = await copyTextToClipboard(handoff.message);
    if (ok) {
      setJustCopied(true);
      setHandoff((prev) => (prev ? { ...prev, copied: true } : prev));
      toast.success(REVIEW_TEXT.cardCopiedToast);
      window.setTimeout(() => setJustCopied(false), 2500);
    }
  }, [handoff]);

  const submit = useCallback(async () => {
    if (stars < REVIEW_LIMITS.minStars || stars > REVIEW_LIMITS.maxStars) {
      setError(REVIEW_TEXT.validationStars);
      return;
    }

    const completeRatings = {} as ReviewRatings;
    for (const category of REVIEW_CATEGORIES) {
      const choice = ratings[category];
      if (!choice) {
        setError(REVIEW_TEXT.validationCategories);
        return;
      }
      completeRatings[category] = choice;
    }

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setError(REVIEW_TEXT.validationMessage);
      return;
    }

    if (!acknowledgedGoogleReview) {
      setError(REVIEW_TEXT.validationConsent);
      return;
    }

    setError("");
    setSubmitting(true);

    // Copy immediately within the click gesture so Safari/Chrome clipboard permissions succeed reliably.
    const copied = await copyTextToClipboard(trimmedMessage);

    try {
      const saved = await submitGuestReview({
        bookingId: review.bookingId,
        stars,
        ratings: completeRatings,
        note: note.trim(),
        message: trimmedMessage,
        acknowledgedGoogleReview: true,
      });

      const targetUrl = saved.googleReviewUrl || review.googleReviewUrl;
      window.open(targetUrl, "_blank", "noopener,noreferrer");

      setHandoff({
        stars,
        message: trimmedMessage,
        googleReviewUrl: targetUrl,
        copied,
      });

      if (copied) {
        toast.success(REVIEW_TEXT.cardCopiedToast);
      }
    } catch (err) {
      const text = getErrorMessage(err);
      setError(text);
      toast.error(text);
    } finally {
      setSubmitting(false);
    }
  }, [acknowledgedGoogleReview, message, note, ratings, review.bookingId, review.googleReviewUrl, stars]);

  return {
    stars,
    hoveredStar,
    setHoveredStar,
    ratings,
    ratedCount,
    note,
    message,
    isCustomMessage,
    acknowledgedGoogleReview,
    setAcknowledgedGoogleReview,
    submitting,
    error,
    handoff,
    justCopied,
    selectStars,
    selectRating,
    updateNote,
    updateMessage,
    resetMessageToAuto,
    copyHandoffText,
    submit,
  };
}
