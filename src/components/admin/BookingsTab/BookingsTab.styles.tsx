import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";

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

export const BookingFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-col gap-2 border-t border-brand/10 pt-3",
);
export const BookingTotalRow = tw("div", "flex items-baseline justify-between gap-2");
export const BookingTotalLabel = tw("span", "text-xs font-semibold tracking-wider text-muted uppercase");
export const BookingTotal = tw("p", "text-xl font-bold text-brand-deep tabular-nums");
export const BookingStatusNote = tw(
  "p",
  "rounded-xl border border-brand/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink/80",
);
export const BookingTimestamp = tw("p", "text-[11px] font-medium text-muted tabular-nums");
