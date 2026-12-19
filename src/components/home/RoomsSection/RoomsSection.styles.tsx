import Image from "next/image";
import { ChatCta } from "@/components/chat/ChatCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const RoomsFilterBar = tw(
  "div",
  "mt-7 flex flex-col gap-3.5 @3xl:flex-row @3xl:items-center @3xl:justify-between",
);
export const RoomsToolbarRight = tw("div", "flex flex-wrap items-center justify-between gap-3 @3xl:justify-end");
export const RoomsCountNote = tw("p", "text-sm font-medium text-muted tabular-nums");
export const ViewModeGroup = tw(
  "div",
  "liquid-glass-pill inline-flex items-center gap-1 rounded-full p-1",
);
export const ViewModeButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all",
    $active ? "liquid-glass-accent text-white" : "text-muted hover:text-ink",
  ),
);

export const RoomsGrid = tw("ul", "mt-6 grid grid-cols-1 gap-6 @2xl:grid-cols-2 @4xl:grid-cols-3");

export const RoomsStateCard = tw(
  "div",
  "liquid-glass liquid-glass-border mt-6 flex flex-col items-center justify-center gap-3 rounded-[28px] px-6 py-12 text-center",
);
export const RoomsStateText = tw("p", "max-w-[44ch] text-sm font-medium text-muted");
export const RoomsRetryButton = tw(Button, "mt-1");
export const RoomSkeletonCard = tw(
  "li",
  "liquid-glass liquid-glass-border flex h-[450px] animate-pulse flex-col overflow-hidden rounded-[28px]",
);
export const RoomSkeletonPhoto = tw("div", "h-60 w-full bg-brand-soft/45");
export const RoomSkeletonBody = tw("div", "flex flex-1 flex-col gap-3 p-6");
export const RoomSkeletonLine = tw("div", "h-4 rounded-full bg-brand-soft/55");

export const RoomCardItem = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive group flex flex-col overflow-hidden rounded-[28px] hover:-translate-y-1",
);
export const RoomPhotoTrigger = tw("button", "relative block h-60 w-full overflow-hidden text-left");
export const RoomCardPhoto = tw(Photo, "relative h-full w-full overflow-hidden");
export const RoomPhotoFallback = tw(
  "div",
  "flex h-full w-full items-center justify-center bg-brand-soft/60 text-sm font-semibold text-brand",
);
export const RoomPhotoScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent",
);
export const RoomBadgePill = tw("span", ({ $featured }: { $featured?: boolean }) =>
  cn(
    "absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide",
    $featured
      ? "border border-white/35 bg-accent/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_rgba(201,80,47,0.35)] backdrop-blur-md"
      : "liquid-glass-pill text-brand",
  ),
);
export const RoomDiscountPhotoPill = tw(
  "span",
  "absolute top-3.5 right-3.5 rounded-full border border-white/40 bg-accent/92 px-2.5 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_rgba(201,80,47,0.34)] backdrop-blur-md tabular-nums",
);
export const RoomPhotoCountPill = tw(
  "span",
  "liquid-glass-dark absolute bottom-3 left-3.5 rounded-full px-2.5 py-1 text-xs font-medium text-white tabular-nums",
);
export const RoomViewPill = tw(
  "span",
  "liquid-glass-dark absolute right-3.5 bottom-3 rounded-full px-2.5 py-1 text-xs font-medium text-white",
);

export const RoomCardBody = tw("div", "flex flex-1 flex-col p-5 @xl:p-6");
export const RoomCardTopMeta = tw("div", "flex items-center justify-between gap-2");
export const RoomTagline = tw("p", "text-xs font-bold tracking-wider text-brand uppercase");
export const RoomCategoryTag = tw(
  "span",
  "shrink-0 rounded-full border border-white/75 bg-white/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-muted uppercase backdrop-blur-xs",
);
export const RoomTitleRow = tw("div", "mt-1.5 flex items-baseline justify-between gap-3");
export const RoomCardTitle = tw("h3", "font-serif text-2xl leading-snug font-semibold text-ink tabular-nums");
export const RoomPricingBlock = tw(
  "div",
  "mt-3 flex flex-col gap-1 rounded-2xl border border-brand/12 bg-white/65 px-3.5 py-2.5 backdrop-blur-xs",
);
export const RoomOldPriceRow = tw("div", "flex flex-wrap items-center gap-2");
export const RoomOldPrice = tw("span", "text-xs font-medium text-muted line-through tabular-nums");
export const RoomDiscountBadge = tw(
  "span",
  "rounded-full border border-accent/20 bg-accent/12 px-2 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap text-accent uppercase tabular-nums",
);
export const RoomNewPriceRow = tw("div", "flex items-baseline gap-1.5");
export const RoomNewPrice = tw(
  "span",
  "text-2xl leading-none font-bold tracking-tight whitespace-nowrap text-brand-deep tabular-nums",
);
export const RoomPriceUnit = tw("span", "text-xs font-medium whitespace-nowrap text-muted");
export const RoomBoardLabel = tw(
  "span",
  "text-[10px] font-bold tracking-wider whitespace-nowrap text-brand uppercase",
);
export const RoomBoardStrip = tw(
  "div",
  "mt-1.5 flex flex-col gap-1.5 border-t border-brand/10 pt-2",
);
export const RoomBoardItem = tw("div", "flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5");
export const RoomBoardName = tw("span", "text-[11px] font-medium text-muted");
export const RoomBoardPrice = tw("span", "text-[12.5px] font-bold whitespace-nowrap text-ink tabular-nums");
export const RoomSpecsRow = tw("div", "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-ink");
export const RoomSpecItem = tw("span", "inline-flex items-center gap-1.5");
export const RoomSpecIcon = tw(Icon, "text-brand");
export const RoomCardDetail = tw("p", "mt-3 text-[15px] leading-relaxed text-muted");
export const RoomNoticeTag = tw(
  "p",
  "mt-2.5 rounded-xl border border-brand/15 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink/80",
);
export const RoomTagList = tw("ul", "mt-4 flex flex-wrap gap-1.5");
export const RoomTagBadge = tw(Badge, "px-2.5 py-1 text-xs backdrop-blur-xs");
export const RoomActionsRow = tw("div", "mt-auto flex flex-wrap items-center gap-2.5 pt-5");
export const RoomDetailsButton = tw(
  "button",
  getButtonClassName({
    variant: "outline",
    size: "sm",
    className: "min-w-fit flex-1 whitespace-nowrap bg-white/55 backdrop-blur-xs hover:bg-brand-soft/80",
  }),
);
export const RoomAskButton = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "sm", className: "liquid-glass-accent min-w-fit flex-1 whitespace-nowrap" }),
);

/* Side-by-side live room comparison (compact stacked sheet on mobile/tablet, full table on desktop) */
export const CompareMobileShell = tw(
  "ul",
  "liquid-glass liquid-glass-sheen liquid-glass-border mt-6 divide-y divide-brand/12 overflow-hidden rounded-[26px] @5xl:hidden",
);
export const CompareMobileRow = tw("li", "relative z-10 flex flex-col gap-3 p-4 transition-colors hover:bg-white/45");
export const CompareMobileTop = tw("div", "flex items-start justify-between gap-3");
export const CompareMobileRoomBtn = tw("button", "group flex min-w-0 items-center gap-3 text-left");
export const CompareMobilePriceBox = tw("div", "shrink-0 text-right");
export const CompareMobilePriceUnit = tw("p", "text-[11px] font-medium text-muted");
export const CompareMobileSpecs = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border border-brand/10 bg-white/60 px-3 py-2 text-xs font-medium text-ink",
);
export const CompareMobileSpec = tw("span", "inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums");
export const CompareMobileActions = tw("div", "grid grid-cols-2 gap-2 pt-0.5");

export const CompareTableShell = tw(
  "div",
  "liquid-glass liquid-glass-sheen liquid-glass-border mt-6 hidden overflow-hidden rounded-[28px] @5xl:block",
);
export const CompareTableScroller = tw("div", "relative z-10 overflow-x-auto");
export const CompareTable = tw("table", "w-full border-collapse text-left");
export const CompareHeadRow = tw("tr", "border-b border-brand/12 bg-brand-soft/35");
export const CompareHeadCell = tw(
  "th",
  "px-5 py-3.5 text-[11px] font-bold tracking-widest whitespace-nowrap text-brand-deep/80 uppercase",
);
export const CompareRow = tw(
  "tr",
  "border-b border-brand/10 transition-colors last:border-b-0 even:bg-white/25 hover:bg-white/55",
);
export const CompareCell = tw("td", "px-5 py-4 align-middle text-sm text-ink");
export const CompareRoomButton = tw("button", "group flex items-center gap-3.5 text-left");
export const CompareThumb = tw(
  Photo,
  "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/80 shadow-xs",
);
export const CompareRoomName = tw(
  "p",
  "font-serif text-base leading-snug font-semibold whitespace-nowrap text-ink tabular-nums group-hover:text-brand",
);
export const CompareRoomSub = tw("p", "mt-0.5 text-xs font-medium whitespace-nowrap text-muted");
export const CompareOldPriceRow = tw("div", "flex items-center gap-1.5");
export const CompareMobileOldPriceRow = tw("div", "flex items-center justify-end gap-1.5");
export const CompareOldPrice = tw("span", "text-[11px] font-medium whitespace-nowrap text-muted line-through tabular-nums");
export const CompareDiscountPill = tw(
  "span",
  "rounded-full border border-accent/20 bg-accent/12 px-1.5 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap text-accent uppercase tabular-nums",
);
export const ComparePrice = tw("p", "text-lg leading-tight font-bold whitespace-nowrap text-brand-deep tabular-nums");
export const CompareBoardSummary = tw("p", "mt-1 text-[11px] font-medium whitespace-nowrap text-muted tabular-nums");
export const CompareMobileBoardRow = tw(
  "div",
  "grid grid-cols-2 gap-2 rounded-xl border border-brand/10 bg-white/55 px-3 py-2 text-xs",
);
export const CompareMobileBoardItem = tw("div", "flex items-baseline justify-between gap-2");
export const CompareMobileBoardLabel = tw("span", "font-medium whitespace-nowrap text-muted");
export const CompareMobileBoardPrice = tw("span", "font-bold whitespace-nowrap text-ink tabular-nums");
export const CompareTimes = tw("p", "mt-0.5 text-xs whitespace-nowrap text-muted tabular-nums");
export const CompareBedText = tw("p", "font-medium whitespace-nowrap text-ink");
export const CompareBadge = tw(Badge, "whitespace-nowrap");
export const CompareHighlightsList = tw("div", "flex flex-wrap items-center gap-1.5");
export const CompareActions = tw("div", "flex items-center justify-end gap-2");
export const CompareDetailsButton = tw(
  "button",
  getButtonClassName({
    variant: "outline",
    size: "sm",
    className: "min-h-10 bg-white/65 px-3.5 text-xs whitespace-nowrap backdrop-blur-xs",
  }),
);
export const CompareAskButton = tw(
  ChatCta,
  getButtonClassName({
    variant: "primary",
    size: "sm",
    className: "liquid-glass-accent min-h-10 px-4 text-xs whitespace-nowrap",
  }),
);

/* Quick-look Liquid Glass room details modal with multi-photo gallery */
export const ModalBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 backdrop-blur-md @xl:items-center @xl:p-6",
);
export const ModalDialog = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong relative w-full max-w-2xl overflow-hidden rounded-t-[30px] @xl:rounded-[30px]",
);
export const ModalScrollBody = tw("div", "max-h-[90dvh] overflow-y-auto");
export const ModalHeroPhoto = tw(Photo, "relative h-64 w-full overflow-hidden @xl:h-80");
export const ModalHeroScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 to-transparent",
);
export const ModalCounterPill = tw(
  "span",
  "liquid-glass-dark absolute bottom-3.5 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white tabular-nums",
);
export const ModalNavGroup = tw("div", "absolute right-4 bottom-3.5 z-10 flex items-center gap-2");
export const ModalNavButton = tw(
  "button",
  "liquid-glass-pill flex size-9 items-center justify-center rounded-full text-brand transition-transform hover:scale-105",
);
export const ModalCloseButton = tw(
  "button",
  "absolute top-3.5 right-3.5 z-30 flex size-10 items-center justify-center rounded-full border border-brand/15 bg-white/90 text-ink shadow-[0_8px_22px_rgba(18,38,36,0.2)] backdrop-blur-md transition-all hover:scale-105 hover:bg-white @xl:top-4 @xl:right-4",
);
export const ModalPhotoRail = tw(
  "div",
  "flex gap-2 overflow-x-auto border-b border-white/65 bg-white/45 px-5 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
);
export const ModalPhotoThumbButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition-all",
    $active ? "border-brand ring-2 ring-brand ring-offset-1" : "border-white/75 opacity-75 hover:opacity-100",
  ),
);
export const ModalPhotoThumbImage = tw(Image, "object-cover");
export const ModalContent = tw("div", "p-6 @xl:p-7");
export const ModalTitleRow = tw("div", "mt-1 flex flex-wrap items-end justify-between gap-3");
export const ModalTitle = tw("h3", "font-serif text-3xl font-medium text-ink tabular-nums");
export const ModalPriceBlock = tw("div", "flex flex-col items-start gap-1 @sm:items-end");
export const ModalOldPriceRow = tw("div", "flex items-center gap-2");
export const ModalOldPrice = tw("span", "text-sm font-medium whitespace-nowrap text-muted line-through tabular-nums");
export const ModalNewPriceRow = tw("div", "flex items-baseline gap-1.5");
export const ModalNewPrice = tw(
  "span",
  "text-2xl leading-none font-bold tracking-tight whitespace-nowrap text-brand-deep tabular-nums @xl:text-[28px]",
);
export const ModalDescription = tw("p", "mt-3 text-[15px] leading-relaxed text-muted");
export const ModalMetaStrip = tw(
  "div",
  "liquid-glass-pill liquid-glass-border relative mt-4 flex flex-wrap gap-2 rounded-2xl px-4 py-3 text-[13px] font-medium text-ink",
);
export const ModalBoardSection = tw("div", "mt-5");
export const ModalBoardHeading = tw("h4", "text-xs font-bold tracking-widest text-brand uppercase");
export const ModalBoardGrid = tw("div", "mt-2.5 grid grid-cols-1 gap-2.5 @sm:grid-cols-3");
export const ModalBoardCard = tw("div", ({ $featured }: { $featured?: boolean }) =>
  cn(
    "flex flex-col gap-1 rounded-2xl border px-3.5 py-3",
    $featured ? "border-brand/25 bg-brand-soft/45" : "border-brand/12 bg-white/75",
  ),
);
export const ModalBoardCardTitle = tw("span", "text-[11px] font-bold tracking-wider text-brand uppercase");
export const ModalBoardCardPrice = tw("span", "text-lg leading-tight font-bold text-brand-deep tabular-nums");
export const ModalBoardCardMeta = tw("span", "text-[11px] leading-snug text-muted tabular-nums");
export const ModalMetaDivider = tw("span", "text-line");
export const ModalNoticeBox = tw(
  "div",
  "mt-4 rounded-2xl border border-brand/20 bg-white/75 px-4 py-3 text-sm text-ink",
);
export const ModalSubheadingRow = tw("div", "mt-6 flex items-center justify-between gap-2");
export const ModalSubheading = tw("h4", "text-xs font-bold tracking-widest text-brand uppercase");
export const ModalAmenitiesGrid = tw("ul", "mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink");
export const ModalAmenityItem = tw("li", "flex items-center gap-2");
export const ModalAmenityCheck = tw(
  "span",
  "flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft/90 text-brand",
);
export const ModalConciergeBox = tw(
  "div",
  "liquid-glass-pill liquid-glass-border relative mt-6 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-[13px] leading-relaxed text-brand-deep",
);
export const ModalConciergeIcon = tw(Icon, "mt-0.5 shrink-0 text-brand");
export const ModalFooter = tw("div", "mt-6 flex flex-col gap-3");
export const ModalRoomSwitcher = tw("div", "flex items-center justify-between gap-2");
export const ModalRoomStepBtn = tw(
  "button",
  "liquid-glass-pill inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-brand transition-colors hover:bg-white/85",
);
export const ModalRoomPosition = tw("span", "text-xs font-semibold text-muted tabular-nums");
export const ModalPrimaryAction = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "lg", fullWidth: true, className: "liquid-glass-accent" }),
);
