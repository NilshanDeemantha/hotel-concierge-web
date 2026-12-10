import { fieldStyles } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import type { ReviewOption } from "@/types/chat";
import { cn } from "@/utils/cn";

/* Inline chat attachment card */
export const ReviewCardBox = tw(
  "div",
  "flex flex-col gap-2.5 rounded-2xl border border-brand-tint/80 bg-bg/85 p-3.5 text-[13px] text-muted",
);
export const ReviewCardHeader = tw("div", "flex items-center justify-between gap-2");
export const ReviewCardEyebrow = tw(
  "span",
  "inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-brand uppercase",
);
export const ReviewCardRef = tw("span", "text-[11px] font-semibold text-muted tabular-nums");
export const ReviewCardSummary = tw("p", "text-[13px] font-semibold text-ink");
export const ReviewCardNote = tw("p", "text-[12.5px] leading-snug text-muted");

export const ReviewActionButton = tw(
  "button",
  "inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-4 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(15,92,85,0.2)] transition-all hover:bg-brand-deep active:scale-[0.99]",
);

export const ReviewSecondaryButton = tw(
  "button",
  "inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-brand/30 bg-surface px-4 text-[13.5px] font-semibold text-brand transition-colors hover:bg-brand-soft",
);

export const ReviewExternalLink = tw(
  "a",
  "inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-brand/30 bg-surface px-4 text-[13.5px] font-semibold text-brand transition-colors hover:bg-brand-soft",
);

export const ReviewStatusPill = tw("span", ({ $tone = "neutral" }: { $tone?: "brand" | "neutral" }) =>
  cn(
    "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold",
    $tone === "brand" ? "bg-brand-soft text-brand" : "bg-line text-muted",
  ),
);

/* Full-screen Liquid Glass review modal */
export const ReviewModalBackdrop = tw(
  "div",
  "fixed inset-0 z-[70] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-md sm:items-center sm:p-5",
);
export const ReviewModalDialog = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong relative w-full max-w-xl overflow-hidden rounded-t-[28px] sm:rounded-[28px]",
);
export const ReviewModalClose = tw(
  "button",
  "absolute top-3.5 right-3.5 z-30 flex size-10 cursor-pointer items-center justify-center rounded-full border border-brand/15 bg-white/90 text-ink shadow-[0_8px_22px_rgba(18,38,36,0.16)] backdrop-blur-md transition-all hover:scale-105 hover:bg-white",
);
export const ReviewModalScroll = tw("div", "max-h-[90dvh] overflow-y-auto p-5 sm:p-6");

export const ReviewModalEyebrow = tw(
  "p",
  "pr-10 text-[11.5px] font-bold tracking-widest text-brand uppercase",
);
export const ReviewModalTitle = tw("h3", "mt-1 pr-10 font-serif text-2xl leading-tight font-semibold text-ink");
export const ReviewStayStrip = tw(
  "div",
  "mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-line/80 bg-bg/85 px-3.5 py-2 text-xs font-medium text-muted",
);
export const ReviewStayStrong = tw("span", "font-semibold text-ink");

export const GoogleNoticeBanner = tw(
  "div",
  "mt-4 flex items-start gap-2.5 rounded-2xl border border-brand-tint bg-brand-soft/80 px-3.5 py-3 text-xs leading-relaxed text-brand-deep",
);
export const GoogleNoticeIcon = tw(
  "span",
  "mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-brand text-white",
);
export const GoogleNoticeTitle = tw("p", "text-[13px] font-semibold text-brand-deep");
export const GoogleNoticeBody = tw("p", "mt-0.5 text-[12.5px] leading-relaxed text-ink/80");

export const ReviewForm = tw("form", "mt-5 flex flex-col gap-5");
export const SectionBlock = tw("div", "flex flex-col gap-2");
export const SectionTitleRow = tw("div", "flex items-baseline justify-between gap-2");
export const SectionHeading = tw("p", "text-sm font-semibold text-ink");
export const SectionHint = tw("span", "text-xs text-muted");

/* Star picker */
export const StarRow = tw("div", "flex flex-wrap items-center gap-1.5");
export const StarButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "flex size-11 cursor-pointer items-center justify-center rounded-xl border transition-all duration-150",
    $active
      ? "border-warning/60 bg-gold/25 text-warning shadow-sm scale-[1.03]"
      : "border-line bg-surface text-muted/45 hover:border-warning/40 hover:text-warning/75",
  ),
);
export const StarStatusLabel = tw("span", "ml-1.5 text-sm font-semibold text-ink");

/* Category rating rows */
export const CategoryList = tw("div", "flex flex-col gap-2.5");
export const CategoryCard = tw(
  "div",
  "flex flex-col gap-2.5 rounded-2xl border border-line bg-surface/90 p-3.5",
);
export const CategoryMeta = tw("div", "flex flex-col");
export const CategoryTitle = tw("span", "text-sm font-semibold text-ink");
export const CategoryDescription = tw("span", "text-xs text-muted");
export const OptionPillGrid = tw("div", "grid grid-cols-2 gap-2 sm:grid-cols-4");

const OPTION_ACTIVE_CLASSES: Record<ReviewOption, string> = {
  excellent: "border-ok bg-ok text-white shadow-sm",
  good: "border-brand bg-brand text-white shadow-sm",
  normal: "border-warning bg-warning/15 text-warning-ink",
  bad: "border-danger bg-danger-soft text-danger-dark",
};

export const OptionPillButton = tw(
  "button",
  ({ $selected, $option }: { $selected: boolean; $option: ReviewOption }) =>
    cn(
      "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-semibold transition-all",
      $selected
        ? OPTION_ACTIVE_CLASSES[$option]
        : "border-line bg-bg text-ink/80 hover:border-brand/40 hover:bg-brand-soft/45",
    ),
);

/* Textarea fields & consent */
export const FieldLabelRow = tw("div", "flex items-center justify-between gap-2");
export const FieldLabel = tw("label", "text-sm font-semibold text-ink");
export const ResetDraftButton = tw(
  "button",
  "cursor-pointer text-xs font-semibold text-brand underline underline-offset-2 hover:text-brand-deep",
);
export const NoteTextarea = tw("textarea", cn(fieldStyles.textarea, "h-20 resize-y text-sm"));
export const PreviewTextarea = tw("textarea", cn(fieldStyles.textarea, "h-36 resize-y text-sm leading-relaxed"));
export const FieldFooterRow = tw("div", "flex items-center justify-between gap-2 text-xs text-muted");

export const ConsentLabel = tw(
  "label",
  "flex cursor-pointer items-start gap-2.5 rounded-2xl border border-line bg-surface/90 p-3.5 text-xs leading-relaxed text-ink",
);
export const ConsentCheckbox = tw("input", "mt-0.5 size-4 flex-none accent-brand");

export const ErrorAlert = tw(
  "p",
  "rounded-xl border border-danger-border bg-danger-surface px-3.5 py-2.5 text-xs font-medium text-danger-dark",
);

export const ModalActionsRow = tw("div", "flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end");
export const CancelModalButton = tw(
  "button",
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-bg disabled:opacity-50",
);
export const SubmitModalButton = tw(
  "button",
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,92,85,0.24)] transition-all hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-55",
);

/* Post-submit handoff state */
export const HandoffWrapper = tw("div", "mt-4 flex flex-col gap-4");
export const HandoffHero = tw(
  "div",
  "flex flex-col items-center gap-2 rounded-2xl border border-ok/25 bg-ok/8 p-4 text-center",
);
export const HandoffStarBadge = tw("p", "text-2xl tracking-widest text-warning");
export const HandoffTitle = tw("h4", "font-serif text-xl font-semibold text-ink");
export const HandoffSubtitle = tw("p", "text-xs leading-relaxed text-muted");

export const HandoffSteps = tw("ol", "flex flex-col gap-2 rounded-2xl border border-line bg-surface p-3.5 text-xs text-ink");
export const HandoffStepItem = tw("li", "flex items-start gap-2.5");
export const HandoffStepNumber = tw(
  "span",
  "flex size-5 flex-none items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand",
);
export const HandoffPreviewBox = tw(
  "pre",
  "max-h-40 overflow-y-auto rounded-2xl border border-line bg-bg p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-ink",
);
export const HandoffActions = tw("div", "flex flex-col gap-2.5 sm:flex-row");
export const HandoffPrimaryLink = tw(
  "a",
  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,92,85,0.24)] transition-all hover:bg-brand-deep",
);
export const HandoffCopyButton = tw(
  "button",
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-brand/35 bg-surface px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft",
);
