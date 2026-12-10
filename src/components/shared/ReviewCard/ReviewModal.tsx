"use client";

import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { REVIEW_CATEGORIES, REVIEW_LIMITS } from "@/constants/domain";
import { REVIEW_TEXT } from "@/content/review";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { formatReviewRoomSummary, formatStarGlyphs } from "@/utils/review-draft";
import {
  CancelModalButton,
  CategoryCard,
  CategoryDescription,
  CategoryList,
  CategoryMeta,
  CategoryTitle,
  ConsentCheckbox,
  ConsentLabel,
  ErrorAlert,
  FieldFooterRow,
  FieldLabel,
  FieldLabelRow,
  GoogleNoticeBanner,
  GoogleNoticeBody,
  GoogleNoticeIcon,
  GoogleNoticeTitle,
  HandoffActions,
  HandoffCopyButton,
  HandoffHero,
  HandoffPreviewBox,
  HandoffPrimaryLink,
  HandoffStarBadge,
  HandoffStepItem,
  HandoffStepNumber,
  HandoffSteps,
  HandoffSubtitle,
  HandoffTitle,
  HandoffWrapper,
  ModalActionsRow,
  NoteTextarea,
  OptionPillButton,
  OptionPillGrid,
  PreviewTextarea,
  ResetDraftButton,
  ReviewForm,
  ReviewModalBackdrop,
  ReviewModalClose,
  ReviewModalDialog,
  ReviewModalEyebrow,
  ReviewModalScroll,
  ReviewModalTitle,
  ReviewStayStrip,
  ReviewStayStrong,
  SectionBlock,
  SectionHeading,
  SectionHint,
  SectionTitleRow,
  StarButton,
  StarRow,
  StarStatusLabel,
  SubmitModalButton,
} from "./ReviewCard.styles";
import type { ReviewModalProps } from "./ReviewCard.types";
import { useReviewModal } from "./useReviewModal";

const STAR_VALUES = [1, 2, 3, 4, 5] as const;

/** Accessible modal allowing guests to pick stars, rate each stay aspect, preview their Google review, and open Google Maps. */
export function ReviewModal({ review, onClose }: ReviewModalProps) {
  useEscapeKey(true, onClose);
  const titleId = useId();
  const noteId = useId();
  const previewId = useId();

  const {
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
  } = useReviewModal(review);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (typeof document === "undefined") return null;

  const displayedStars = hoveredStar || stars;
  const roomSummary = formatReviewRoomSummary(review);

  return createPortal(
    <ReviewModalBackdrop
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
    >
      <ReviewModalDialog>
        <ReviewModalClose
          type="button"
          aria-label={REVIEW_TEXT.modalClose}
          onClick={onClose}
          disabled={submitting}
        >
          <Icon name="close" size={18} strokeWidth={2.3} />
        </ReviewModalClose>

        <ReviewModalScroll>
          <ReviewModalEyebrow>{REVIEW_TEXT.modalEyebrow}</ReviewModalEyebrow>
          <ReviewModalTitle id={titleId}>{REVIEW_TEXT.modalTitle}</ReviewModalTitle>

          <ReviewStayStrip>
            <ReviewStayStrong>{roomSummary}</ReviewStayStrong>
            {review.mealPlan ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{review.mealPlan}</span>
              </>
            ) : null}
            {review.checkIn && review.checkOut ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {review.checkIn} to {review.checkOut}
                </span>
              </>
            ) : null}
            {review.reference ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{review.reference}</span>
              </>
            ) : null}
          </ReviewStayStrip>

          {handoff ? (
            <HandoffWrapper>
              <HandoffHero>
                <HandoffStarBadge aria-label={`${handoff.stars} out of 5 stars`}>
                  {formatStarGlyphs(handoff.stars)}
                </HandoffStarBadge>
                <HandoffTitle>{REVIEW_TEXT.handoffTitle}</HandoffTitle>
                <HandoffSubtitle>
                  {handoff.copied ? REVIEW_TEXT.handoffCopied : REVIEW_TEXT.handoffCopyFailed}
                </HandoffSubtitle>
              </HandoffHero>

              <HandoffSteps>
                <HandoffStepItem>
                  <HandoffStepNumber>1</HandoffStepNumber>
                  <span>{REVIEW_TEXT.handoffStepStars(handoff.stars)}</span>
                </HandoffStepItem>
                <HandoffStepItem>
                  <HandoffStepNumber>2</HandoffStepNumber>
                  <span>{REVIEW_TEXT.handoffStepPaste}</span>
                </HandoffStepItem>
              </HandoffSteps>

              <HandoffPreviewBox>{handoff.message}</HandoffPreviewBox>

              <HandoffActions>
                <HandoffCopyButton type="button" onClick={copyHandoffText}>
                  <Icon name={justCopied ? "check" : "copy"} size={16} strokeWidth={2.2} />
                  <span>{justCopied ? REVIEW_TEXT.handoffCopiedBtn : REVIEW_TEXT.handoffCopyBtn}</span>
                </HandoffCopyButton>
                <HandoffPrimaryLink
                  href={handoff.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{REVIEW_TEXT.handoffOpenGoogleBtn}</span>
                  <Icon name="externalLink" size={16} strokeWidth={2.2} />
                </HandoffPrimaryLink>
              </HandoffActions>

              <ModalActionsRow>
                <CancelModalButton type="button" onClick={onClose}>
                  {REVIEW_TEXT.handoffDoneBtn}
                </CancelModalButton>
              </ModalActionsRow>
            </HandoffWrapper>
          ) : (
            <>
              <GoogleNoticeBanner>
                <GoogleNoticeIcon aria-hidden="true">
                  <Icon name="pin" size={14} strokeWidth={2.3} />
                </GoogleNoticeIcon>
                <div>
                  <GoogleNoticeTitle>{REVIEW_TEXT.modalGoogleNoticeTitle}</GoogleNoticeTitle>
                  <GoogleNoticeBody>{REVIEW_TEXT.modalGoogleNoticeBody}</GoogleNoticeBody>
                </div>
              </GoogleNoticeBanner>

              <ReviewForm
                onSubmit={(event) => {
                  event.preventDefault();
                  void submit();
                }}
                noValidate
              >
                <SectionBlock>
                  <SectionTitleRow>
                    <SectionHeading>{REVIEW_TEXT.starsHeading}</SectionHeading>
                    <SectionHint>{REVIEW_TEXT.starsHint}</SectionHint>
                  </SectionTitleRow>
                  <StarRow
                    role="radiogroup"
                    aria-label={REVIEW_TEXT.starsHeading}
                    onMouseLeave={() => setHoveredStar(0)}
                  >
                    {STAR_VALUES.map((value) => {
                      const active = value <= displayedStars;
                      return (
                        <StarButton
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={stars === value}
                          aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                          $active={active}
                          onMouseEnter={() => setHoveredStar(value)}
                          onClick={() => selectStars(value)}
                        >
                          <Icon
                            name="star"
                            size={22}
                            strokeWidth={1.8}
                            fill={active ? "currentColor" : "none"}
                          />
                        </StarButton>
                      );
                    })}
                    {displayedStars > 0 ? (
                      <StarStatusLabel>{REVIEW_TEXT.starLabels[displayedStars]}</StarStatusLabel>
                    ) : null}
                  </StarRow>
                </SectionBlock>

                <SectionBlock>
                  <SectionTitleRow>
                    <SectionHeading>{REVIEW_TEXT.categoriesHeading}</SectionHeading>
                    <SectionHint>
                      {REVIEW_TEXT.categoriesProgress(ratedCount, REVIEW_CATEGORIES.length)}
                    </SectionHint>
                  </SectionTitleRow>

                  <CategoryList>
                    {REVIEW_TEXT.categories.map((category) => (
                      <CategoryCard key={category.key}>
                        <CategoryMeta>
                          <CategoryTitle>{category.label}</CategoryTitle>
                          <CategoryDescription>{category.description}</CategoryDescription>
                        </CategoryMeta>
                        <OptionPillGrid role="radiogroup" aria-label={category.label}>
                          {REVIEW_TEXT.options.map((option) => {
                            const selected = ratings[category.key] === option.key;
                            return (
                              <OptionPillButton
                                key={option.key}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                $selected={selected}
                                $option={option.key}
                                onClick={() => selectRating(category.key, option.key)}
                              >
                                {option.label}
                              </OptionPillButton>
                            );
                          })}
                        </OptionPillGrid>
                      </CategoryCard>
                    ))}
                  </CategoryList>
                </SectionBlock>

                <SectionBlock>
                  <FieldLabel htmlFor={noteId}>{REVIEW_TEXT.noteLabel}</FieldLabel>
                  <NoteTextarea
                    id={noteId}
                    value={note}
                    onChange={(event) => updateNote(event.target.value)}
                    placeholder={REVIEW_TEXT.notePlaceholder}
                    maxLength={REVIEW_LIMITS.maxNoteChars}
                  />
                  <FieldFooterRow>
                    <span />
                    <span>
                      {note.length} / {REVIEW_LIMITS.maxNoteChars}
                    </span>
                  </FieldFooterRow>
                </SectionBlock>

                <SectionBlock>
                  <FieldLabelRow>
                    <FieldLabel htmlFor={previewId}>{REVIEW_TEXT.previewLabel}</FieldLabel>
                    {isCustomMessage ? (
                      <ResetDraftButton type="button" onClick={resetMessageToAuto}>
                        {REVIEW_TEXT.resetDraft}
                      </ResetDraftButton>
                    ) : null}
                  </FieldLabelRow>
                  <PreviewTextarea
                    id={previewId}
                    value={message}
                    onChange={(event) => updateMessage(event.target.value)}
                    maxLength={REVIEW_LIMITS.maxMessageChars}
                  />
                  <FieldFooterRow>
                    <span>{REVIEW_TEXT.previewHint}</span>
                    <span>
                      {message.length} / {REVIEW_LIMITS.maxMessageChars}
                    </span>
                  </FieldFooterRow>
                </SectionBlock>

                <ConsentLabel>
                  <ConsentCheckbox
                    type="checkbox"
                    checked={acknowledgedGoogleReview}
                    onChange={(event) => setAcknowledgedGoogleReview(event.target.checked)}
                  />
                  <span>{REVIEW_TEXT.googleConsentLabel}</span>
                </ConsentLabel>

                {error ? <ErrorAlert role="alert">{error}</ErrorAlert> : null}

                <ModalActionsRow>
                  <CancelModalButton type="button" onClick={onClose} disabled={submitting}>
                    {REVIEW_TEXT.cancelCta}
                  </CancelModalButton>
                  <SubmitModalButton type="submit" disabled={submitting}>
                    <span>{submitting ? REVIEW_TEXT.submittingCta : REVIEW_TEXT.submitCta}</span>
                    <Icon name="externalLink" size={16} strokeWidth={2.2} />
                  </SubmitModalButton>
                </ModalActionsRow>
              </ReviewForm>
            </>
          )}
        </ReviewModalScroll>
      </ReviewModalDialog>
    </ReviewModalBackdrop>,
    document.body,
  );
}
