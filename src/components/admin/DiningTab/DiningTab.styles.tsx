import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const DiningStack = tw("div", "flex flex-col gap-5");
export const DiningGrid = tw("ul", "grid grid-cols-1 gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");

export const DiningCardFrame = tw(
  "article",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex h-full flex-col gap-3.5 rounded-[26px] p-5 hover:-translate-y-0.5",
);
export const DiningHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const DiningIdentity = tw("div", "min-w-0");
export const DiningReference = tw("p", "font-serif text-lg leading-tight font-semibold text-ink tabular-nums");
export const DiningPlacedAt = tw("p", "mt-0.5 text-xs font-medium text-muted tabular-nums");
export const DiningStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");
export const DiningTagsRow = tw("div", "relative z-10 flex flex-wrap items-center gap-1.5 text-sm");
export const DiningRoomNote = tw("span", "text-xs font-medium text-muted");
export const DiningGuestLine = tw("p", "relative z-10 truncate text-xs font-medium text-muted");

export const DiningScheduleBox = tw(
  "div",
  "relative z-10 flex flex-col gap-2 rounded-2xl border border-brand/12 bg-white/70 p-3 backdrop-blur-xs",
);
export const DiningScheduleGrid = tw("dl", "grid grid-cols-3 gap-2");
export const DiningScheduleCell = tw("div", "flex flex-col gap-0.5");
export const DiningScheduleLabel = tw("dt", "text-[10px] font-bold tracking-wider text-muted uppercase");
export const DiningScheduleValue = tw("dd", "text-xs font-bold text-ink tabular-nums");

export const DiningPhaseBanner = tw("p", ({ $tone }: { $tone: "waiting" | "ready" | "preparing" | "ok" }) =>
  cn(
    "flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold",
    $tone === "ready"
      ? "border-brand/25 bg-brand-soft/85 text-brand-deep"
      : $tone === "preparing"
        ? "border-accent/25 bg-accent/12 text-accent"
        : $tone === "ok"
          ? "border-ok/25 bg-ok/12 text-ok"
          : "border-warning/30 bg-warning/15 text-warning-ink",
  ),
);

export const DiningDishList = tw(
  "ul",
  "relative z-10 flex flex-col divide-y divide-brand/10 rounded-2xl border border-brand/10 bg-white/65 px-3.5 py-1 backdrop-blur-xs",
);
export const DiningDishItem = tw("li", "flex flex-col gap-1 py-2.5");
export const DiningDishRow = tw("div", "flex items-baseline justify-between gap-3");
export const DiningDishName = tw("span", "text-sm font-semibold text-ink");
export const DiningDishMeta = tw("span", "inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted");
export const DiningDishPrepTag = tw(
  "span",
  "rounded-full border border-brand/15 bg-brand-soft/65 px-1.5 py-0.5 text-[10px] font-semibold text-brand tabular-nums",
);
export const SpecialRequestBox = tw(
  "p",
  "mt-1 rounded-xl border border-accent/20 bg-accent/10 px-2.5 py-1.5 text-xs text-ink",
);
export const SpecialRequestLabel = tw("span", "font-semibold text-accent");

export const DiningFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-col gap-2.5 border-t border-brand/10 pt-3",
);
export const DiningFooterMeta = tw(
  "div",
  "flex items-center justify-between gap-2 text-xs font-medium text-muted",
);
export const DiningActionButton = tw("button", ({ $tone }: { $tone: "primary" | "complete" | "subtle" }) =>
  cn(
    "inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-60",
    $tone === "primary"
      ? "liquid-glass-accent text-white hover:brightness-105"
      : $tone === "complete"
        ? "bg-ok text-white shadow-sm hover:brightness-105"
        : "border border-brand/20 bg-white/80 text-brand hover:bg-white",
  ),
);

/* Confirmation dialog (fixed positioner kept separate from liquid-glass surface) */
export const ConfirmBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-center justify-center bg-ink/35 p-4 backdrop-blur-sm",
);
export const ConfirmDialogSurface = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong w-full max-w-md overflow-hidden rounded-[28px] p-6 shadow-2xl",
);
export const ConfirmDialogInner = tw("div", "relative z-10 flex flex-col gap-4");
export const ConfirmDialogHeader = tw("div", "flex items-start gap-3.5");
export const ConfirmIconCircle = tw("span", ({ $tone }: { $tone: "brand" | "warning" | "ok" }) =>
  cn(
    "flex size-11 shrink-0 items-center justify-center rounded-2xl border shadow-xs",
    $tone === "ok"
      ? "border-ok/25 bg-ok/15 text-ok"
      : $tone === "warning"
        ? "border-warning/35 bg-warning/18 text-warning-ink"
        : "border-white/80 bg-brand-soft/90 text-brand",
  ),
);
export const ConfirmDialogTitle = tw("h3", "font-serif text-xl leading-snug font-semibold text-ink");
export const ConfirmDialogSubtitle = tw("p", "mt-0.5 text-xs font-medium text-muted");
export const ConfirmDialogBody = tw("p", "text-sm leading-relaxed text-ink/85");
export const ConfirmSummaryCard = tw(
  "div",
  "rounded-2xl border border-brand/12 bg-white/75 px-3.5 py-2.5 text-xs font-medium text-ink/85",
);
export const ConfirmWarningNotice = tw(
  "p",
  "rounded-2xl border border-warning/35 bg-warning/15 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-warning-ink",
);
export const ConfirmActionsRow = tw("div", "mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end");
export const ConfirmCancelButton = tw(
  "button",
  "inline-flex min-h-10 items-center justify-center rounded-full border border-brand/20 bg-white/85 px-5 text-sm font-semibold text-ink transition-colors hover:bg-white disabled:pointer-events-none disabled:opacity-60",
);
export const ConfirmProceedButton = tw("button", ({ $tone }: { $tone: "primary" | "complete" }) =>
  cn(
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition-all disabled:pointer-events-none disabled:opacity-60",
    $tone === "complete" ? "bg-ok shadow-sm hover:brightness-105" : "liquid-glass-accent hover:brightness-105",
  ),
);
