import { ChatCta } from "@/components/chat/ChatCta";
import { Badge } from "@/components/ui/Badge";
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

export const RoomsGrid = tw("ul", "mt-6 grid gap-6 @2xl:grid-cols-2 @4xl:grid-cols-3");

export const RoomCardItem = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive group flex flex-col overflow-hidden rounded-[28px] hover:-translate-y-1",
);
export const RoomPhotoTrigger = tw("button", "relative block h-60 w-full overflow-hidden text-left");
export const RoomCardPhoto = tw(Photo, "relative h-full w-full overflow-hidden");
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
export const RoomCardTitle = tw("h3", "mt-1.5 font-serif text-2xl leading-snug font-semibold text-ink");
export const RoomSpecsRow = tw("div", "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-ink");
export const RoomSpecItem = tw("span", "inline-flex items-center gap-1.5");
export const RoomSpecIcon = tw(Icon, "text-brand");
export const RoomCardDetail = tw("p", "mt-3 text-[15px] leading-relaxed text-muted");
export const RoomTagList = tw("ul", "mt-4 flex flex-wrap gap-1.5");
export const RoomTagBadge = tw(Badge, "px-2.5 py-1 text-xs backdrop-blur-xs");
export const RoomActionsRow = tw("div", "mt-auto flex flex-wrap items-center gap-2.5 pt-5");
export const RoomDetailsButton = tw(
  "button",
  getButtonClassName({ variant: "outline", size: "sm", className: "flex-1 bg-white/55 backdrop-blur-xs hover:bg-brand-soft/80" }),
);
export const RoomAskButton = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "sm", className: "liquid-glass-accent flex-1" }),
);

/* Side-by-side tier comparison table */
export const CompareTableShell = tw(
  "div",
  "liquid-glass liquid-glass-sheen liquid-glass-border mt-6 overflow-x-auto rounded-[28px]",
);
export const CompareTable = tw("table", "relative z-10 w-full min-w-[760px] border-collapse text-left");
export const CompareHeadRow = tw("tr", "border-b border-white/70 bg-white/42");
export const CompareHeadCell = tw("th", "px-5 py-3.5 text-[11px] font-bold tracking-widest text-muted uppercase");
export const CompareRow = tw(
  "tr",
  "border-b border-white/55 transition-colors last:border-b-0 hover:bg-white/45",
);
export const CompareCell = tw("td", "px-5 py-4 align-middle text-sm text-ink");
export const CompareRoomButton = tw("button", "group flex items-center gap-3.5 text-left");
export const CompareThumb = tw(
  Photo,
  "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/80 shadow-xs",
);
export const CompareRoomName = tw("p", "font-serif text-base font-semibold text-ink group-hover:text-brand");
export const CompareRoomSub = tw("p", "mt-0.5 text-xs text-muted");
export const CompareHighlightsList = tw("div", "flex flex-wrap gap-1.5");
export const CompareActions = tw("div", "flex items-center justify-end gap-2");
export const CompareDetailsButton = tw(
  "button",
  getButtonClassName({ variant: "outline", size: "sm", className: "min-h-9 bg-white/55 px-3 text-xs backdrop-blur-xs" }),
);
export const CompareAskButton = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "sm", className: "liquid-glass-accent min-h-9 px-3.5 text-xs" }),
);

/* Quick-look Liquid Glass room details modal */
export const ModalBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 backdrop-blur-md @xl:items-center @xl:p-6",
);
export const ModalDialog = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong relative w-full max-w-2xl overflow-hidden rounded-t-[30px] @xl:rounded-[30px]",
);
export const ModalScrollBody = tw("div", "max-h-[90dvh] overflow-y-auto");
export const ModalHeroPhoto = tw(Photo, "relative h-64 w-full overflow-hidden @xl:h-76");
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
  "liquid-glass-pill absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full text-ink transition-transform hover:scale-105",
);
export const ModalContent = tw("div", "p-6 @xl:p-7");
export const ModalTitle = tw("h3", "mt-1 font-serif text-3xl font-medium text-ink");
export const ModalDescription = tw("p", "mt-3 text-[15px] leading-relaxed text-muted");
export const ModalMetaStrip = tw(
  "div",
  "liquid-glass-pill liquid-glass-border relative mt-4 flex flex-wrap gap-2 rounded-2xl px-4 py-3 text-[13px] font-medium text-ink",
);
export const ModalMetaDivider = tw("span", "text-line");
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
export const ModalFooter = tw("div", "mt-6 flex flex-wrap gap-3");
export const ModalPrimaryAction = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "lg", fullWidth: true, className: "liquid-glass-accent" }),
);
