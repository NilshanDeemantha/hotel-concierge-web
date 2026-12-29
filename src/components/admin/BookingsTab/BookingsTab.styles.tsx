import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const BookingsStack = tw("div", "flex flex-col gap-5");
export const BookingsGrid = tw("ul", "grid grid-cols-1 gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");

export const BookingCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex flex-col gap-3.5 rounded-[26px] p-5 hover:-translate-y-0.5",
);
export const BookingHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const BookingIdentity = tw("div", "flex min-w-0 items-center gap-3");
export const BookingAvatar = tw(
  "span",
  "grid size-10 shrink-0 place-items-center rounded-2xl border border-white/80 bg-brand-soft/90 font-serif text-base font-semibold text-brand uppercase shadow-xs",
);
export const BookingTitleBox = tw("div", "min-w-0");
export const BookingReference = tw("p", "font-serif text-lg leading-tight font-semibold text-ink tabular-nums");
export const BookingGuestName = tw("p", "mt-0.5 truncate text-xs font-medium text-muted");
export const BookingStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");

export const BookingStayBox = tw(
  "div",
  "relative z-10 flex flex-col gap-2 rounded-2xl border border-brand/10 bg-white/65 p-3.5 backdrop-blur-xs",
);
export const BookingRoomRow = tw("div", "flex flex-wrap items-center justify-between gap-2");
export const BookingRoomTitle = tw("p", "inline-flex items-center gap-1.5 text-sm font-semibold text-ink");
export const BookingStayLine = tw(
  "p",
  "inline-flex items-center gap-1.5 text-xs font-medium text-muted tabular-nums",
);
export const BookingMetaChipsRow = tw("div", "flex flex-wrap items-center gap-1.5 pt-0.5");
export const BookingBrandIcon = tw(Icon, "shrink-0 text-brand");

export const RequestsBox = tw(
  "div",
  "relative z-10 flex flex-col gap-2 rounded-2xl border border-brand/10 bg-white/65 p-3.5 backdrop-blur-xs",
);
export const RequestsLabel = tw("p", "text-xs font-semibold tracking-wider text-muted uppercase");
export const RequestRow = tw("div", "flex flex-wrap items-center gap-1.5");
export const RequestTags = tw("ul", "flex flex-wrap items-center gap-1.5");
export const RequestTag = tw(
  "li",
  "inline-flex items-center gap-1 rounded-full bg-accent/14 py-0.5 pr-0.5 pl-3 text-xs font-bold text-accent wrap-anywhere",
);
export const RequestRemoveButton = tw(
  "button",
  "grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent/20 disabled:pointer-events-none disabled:opacity-55",
);
export const RequestAddButton = tw(
  "button",
  "inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border border-brand/25 bg-white/85 px-3 text-xs font-semibold text-brand hover:border-brand hover:bg-brand-soft/60 disabled:pointer-events-none disabled:opacity-55",
);
export const RequestForm = tw("form", "flex items-center gap-1.5");
export const RequestInput = tw(
  "input",
  "min-h-9 min-w-0 flex-1 rounded-full border border-line bg-white px-3.5 text-base text-ink placeholder:text-muted",
);

export const BookingFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-col gap-2.5 border-t border-brand/10 pt-3",
);
export const BookingTotalRow = tw("div", "flex items-baseline justify-between gap-2");
export const BookingTotalLabel = tw("span", "text-xs font-semibold tracking-wider text-muted uppercase");
export const BookingTotal = tw("p", "text-xl font-bold text-brand-deep tabular-nums");
export const BookingExtrasRow = tw(
  "div",
  "flex items-center justify-between gap-2 rounded-xl border border-accent/20 bg-accent/8 px-3 py-1.5 text-xs font-semibold text-ink",
);
export const BookingExtrasAmount = tw("span", "font-bold text-accent tabular-nums");
export const BookingStatusNote = tw(
  "p",
  "rounded-xl border border-brand/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink/80",
);
export const BookingActionsRow = tw("div", "flex flex-wrap items-center gap-2 pt-0.5");
export const BookingActionButton = tw(
  "button",
  ({ $tone = "primary" }: { $tone?: "primary" | "outline" | "complete" }) =>
    cn(
      "inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 active:translate-y-0 disabled:pointer-events-none disabled:opacity-55",
      $tone === "primary" &&
        "bg-brand text-white shadow-[0_6px_16px_rgba(15,92,85,0.2)] hover:-translate-y-px hover:bg-brand-deep",
      $tone === "complete" &&
        "bg-ok text-white shadow-[0_6px_16px_rgba(22,128,90,0.22)] hover:-translate-y-px hover:brightness-95",
      $tone === "outline" &&
        "border border-brand/25 bg-white/85 text-brand hover:-translate-y-px hover:border-brand hover:bg-brand-soft/60",
    ),
);
export const BookingTimestamp = tw("p", "text-[11px] font-medium text-muted tabular-nums");

// Shared Front-Desk Modal Primitives (Check-In, Folio & Check-Out)
export const FrontDeskBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-3 backdrop-blur-xs sm:p-5 print:static print:block print:bg-white print:p-0",
);
export const FrontDeskDialog = tw(
  "div",
  "relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-white/80 bg-surface shadow-[0_24px_70px_rgba(15,35,32,0.26)] print:max-h-none print:max-w-none print:rounded-none print:border-0 print:shadow-none",
);
export const FrontDeskHeader = tw(
  "div",
  "flex items-start justify-between gap-4 border-b border-line bg-brand-soft/45 px-5 py-4 sm:px-6",
);
export const FrontDeskHeaderMain = tw("div", "flex min-w-0 items-start gap-3");
export const FrontDeskHeaderIcon = tw(
  "span",
  ({ $tone = "brand" }: { $tone?: "brand" | "ok" | "accent" }) =>
    cn(
      "grid size-11 shrink-0 place-items-center rounded-2xl border shadow-xs",
      $tone === "brand" && "border-white/80 bg-white text-brand",
      $tone === "ok" && "border-ok/25 bg-ok/12 text-ok",
      $tone === "accent" && "border-accent/25 bg-accent/12 text-accent",
    ),
);
export const FrontDeskTitle = tw("h2", "font-serif text-xl leading-tight font-semibold text-ink sm:text-2xl");
export const FrontDeskSubtitle = tw("p", "mt-0.5 text-xs font-medium text-muted sm:text-sm");
export const FrontDeskCloseBtn = tw(
  "button",
  "grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white/90 text-muted transition-colors hover:border-brand/30 hover:text-ink print:hidden",
);

export const FrontDeskBody = tw(
  "div",
  "flex flex-1 flex-col gap-5 overflow-y-auto px-5 py-5 sm:px-6 print:overflow-visible",
);
export const FrontDeskFooter = tw(
  "div",
  "flex flex-wrap items-center justify-end gap-2.5 border-t border-line bg-bg/80 px-5 py-3.5 sm:px-6 print:hidden",
);
export const ModalSecondaryBtn = tw(
  "button",
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-bg disabled:opacity-55",
);
export const ModalPrimaryBtn = tw(
  "button",
  ({ $tone = "brand" }: { $tone?: "brand" | "ok" }) =>
    cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-all disabled:pointer-events-none disabled:opacity-55",
      $tone === "brand" && "bg-brand shadow-[0_6px_18px_rgba(15,92,85,0.22)] hover:bg-brand-deep",
      $tone === "ok" && "bg-ok shadow-[0_6px_18px_rgba(22,128,90,0.24)] hover:brightness-95",
    ),
);

// Summary Banners & Sections inside Modals
export const StaySummaryStrip = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/15 bg-brand-soft/45 px-4 py-3",
);
export const StaySummaryLeft = tw("div", "flex flex-col gap-0.5");
export const StaySummaryPrimary = tw("p", "text-sm font-semibold text-ink");
export const StaySummarySecondary = tw("p", "text-xs font-medium text-muted tabular-nums");
export const StaySummaryRight = tw("div", "flex flex-col items-end gap-0.5");
export const StaySummaryTotal = tw("p", "text-base font-bold text-brand-deep tabular-nums");

export const InfoBanner = tw(
  "div",
  ({ $tone = "info" }: { $tone?: "info" | "warning" | "ok" }) =>
    cn(
      "flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs font-medium",
      $tone === "info" && "border-brand/20 bg-brand-soft/45 text-brand-deep",
      $tone === "warning" && "border-warning/35 bg-warning/14 text-warning-ink",
      $tone === "ok" && "border-ok/25 bg-ok/10 text-ok",
    ),
);
export const BannerIcon = tw(Icon, "mt-0.5 shrink-0");

export const ModalSectionCard = tw(
  "section",
  "flex flex-col gap-3.5 rounded-2xl border border-line bg-bg/45 p-4",
);
export const ModalSectionHeader = tw("div", "flex flex-wrap items-center justify-between gap-2");
export const ModalSectionTitle = tw(
  "h3",
  "inline-flex items-center gap-2 text-xs font-bold tracking-wider text-brand uppercase",
);
export const FormGridTwo = tw("div", "grid grid-cols-1 gap-3.5 sm:grid-cols-2");
export const FormGridThree = tw("div", "grid grid-cols-1 gap-3.5 sm:grid-cols-3");

// Adult & Child Guest Registration Cards
export const AdultCardsStack = tw("div", "flex flex-col gap-3.5");
export const AdultGuestCard = tw(
  "div",
  "flex flex-col gap-3.5 rounded-2xl border border-brand/18 bg-surface p-4 shadow-2xs",
);
export const AdultGuestCardHeader = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5",
);
export const AdultGuestCardTitle = tw(
  "h4",
  "inline-flex items-center gap-2 text-sm font-bold text-ink",
);
export const ChildList = tw("div", "flex flex-col gap-2.5");
export const ChildRow = tw(
  "div",
  "grid grid-cols-1 items-center gap-2.5 rounded-xl border border-line bg-surface p-2.5 sm:grid-cols-[auto_1.3fr_1fr]",
);
export const ChildIndexBadge = tw(
  "span",
  "inline-flex h-8 items-center justify-center rounded-lg bg-brand-soft/80 px-2.5 text-xs font-bold text-brand",
);
export const CompactInput = tw(
  "input",
  "h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none",
);
export const IconGhostBtn = tw(
  "button",
  "grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-white text-muted transition-colors hover:border-danger/40 hover:bg-danger-soft/40 hover:text-danger-ink disabled:opacity-45",
);
export const SmallPillBtn = tw(
  "button",
  "inline-flex min-h-8 items-center gap-1.5 rounded-full border border-brand/25 bg-white px-3 text-xs font-semibold text-brand transition-colors hover:border-brand hover:bg-brand-soft/60",
);

// Folio Catalog & Line Items
export const CategoryTabsRow = tw("div", "flex flex-wrap items-center gap-1.5 print:hidden");
export const CategoryTabBtn = tw(
  "button",
  ({ $active }: { $active?: boolean }) =>
    cn(
      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
      $active
        ? "bg-brand text-white shadow-xs"
        : "border border-line bg-white text-muted hover:border-brand/30 hover:text-ink",
    ),
);

export const CatalogChipsGrid = tw(
  "div",
  "grid grid-cols-1 gap-2 sm:grid-cols-2 print:hidden",
);
export const CatalogItemBtn = tw(
  "button",
  "flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-left text-xs transition-all hover:border-brand/40 hover:bg-brand-soft/35",
);
export const CatalogItemName = tw("span", "font-semibold text-ink");
export const CatalogItemPrice = tw(
  "span",
  "inline-flex shrink-0 items-center gap-1 font-bold text-brand tabular-nums",
);

export const CustomChargeBar = tw(
  "div",
  "grid grid-cols-1 gap-2 rounded-xl border border-dashed border-brand/25 bg-white/75 p-2.5 sm:grid-cols-[1.5fr_0.8fr_0.5fr_auto] print:hidden",
);

export const FolioLinesList = tw("div", "flex flex-col gap-2");
export const FolioLineCard = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5",
);
export const FolioLineInfo = tw("div", "min-w-0 flex-1");
export const FolioLineTitle = tw("p", "flex flex-wrap items-center gap-1.5 text-sm font-semibold text-ink");
export const FolioLineSub = tw("p", "mt-0.5 text-xs font-medium text-muted tabular-nums");
export const FolioLineControls = tw("div", "flex flex-wrap items-center gap-2");
export const QtyStepper = tw(
  "div",
  "inline-flex items-center rounded-lg border border-line bg-bg print:hidden",
);
export const QtyBtn = tw(
  "button",
  "grid size-7 place-items-center text-sm font-bold text-ink transition-colors hover:bg-white disabled:opacity-40",
);
export const QtyValue = tw("span", "min-w-7 text-center text-xs font-bold text-ink tabular-nums");
export const FolioLineAmount = tw("span", "min-w-22 text-right text-sm font-bold text-ink tabular-nums");
export const PaidToggleBtn = tw(
  "button",
  ({ $paid }: { $paid?: boolean }) =>
    cn(
      "inline-flex min-h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors",
      $paid
        ? "border border-ok/30 bg-ok/14 text-ok"
        : "border border-line bg-bg text-muted hover:border-brand/30 hover:text-ink",
    ),
);
export const EmptyLineHint = tw("p", "py-2 text-xs font-medium text-muted");

// Settlement Ledger Box
export const LedgerSummaryBox = tw(
  "div",
  "flex flex-col gap-2 rounded-2xl border border-brand/20 bg-white p-4",
);
export const LedgerRow = tw(
  "div",
  ({ $bold }: { $bold?: boolean }) =>
    cn(
      "flex items-baseline justify-between gap-3 tabular-nums",
      $bold ? "border-t border-line pt-2.5 text-base font-bold text-brand-deep" : "text-xs font-medium text-muted",
    ),
);
export const LedgerValue = tw("span", "font-semibold text-ink");
export const PolicyCheckBoxCard = tw(
  "div",
  "rounded-2xl border border-brand/20 bg-brand-soft/35 p-3.5 print:hidden",
);

// Read-Only Key-Value Grid for Receipt / Stay Details
export const DetailPairsGrid = tw("dl", "grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2");
export const DetailPair = tw("div", "rounded-xl border border-line bg-surface px-3 py-2");
export const DetailTerm = tw("dt", "text-[11px] font-semibold tracking-wider text-muted uppercase");
export const DetailValue = tw("dd", "mt-0.5 font-semibold text-ink break-words");
