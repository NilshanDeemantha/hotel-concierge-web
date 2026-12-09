import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";

export const DiningStack = tw("div", "flex flex-col gap-5");
export const DiningGrid = tw("ul", "grid gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");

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
export const DiningDishList = tw(
  "ul",
  "relative z-10 flex flex-col divide-y divide-brand/10 rounded-2xl border border-brand/10 bg-white/65 px-3.5 py-1 backdrop-blur-xs",
);
export const DiningDishItem = tw("li", "flex flex-col gap-1 py-2.5");
export const DiningDishRow = tw("div", "flex items-baseline justify-between gap-3");
export const DiningDishName = tw("span", "text-sm font-semibold text-ink");
export const DiningDishCourse = tw("span", "shrink-0 text-xs font-medium text-muted");
export const SpecialRequestBox = tw(
  "p",
  "mt-1 rounded-xl border border-accent/20 bg-accent/10 px-2.5 py-1.5 text-xs text-ink",
);
export const SpecialRequestLabel = tw("span", "font-semibold text-accent");
export const DiningFooter = tw(
  "div",
  "relative z-10 mt-auto flex items-center justify-between gap-2 border-t border-brand/10 pt-2.5 text-xs font-medium text-muted",
);
