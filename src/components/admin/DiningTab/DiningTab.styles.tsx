import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { tw } from "@/styles/tw";

export const DiningStack = tw("div", "flex flex-col gap-4");
export const DiningGrid = tw("ul", "grid gap-3 @3xl:grid-cols-2");

export const DiningCardFrame = tw(Card, "flex flex-col gap-3");
export const DiningHeaderRow = tw("div", "flex items-start justify-between gap-3");
export const DiningIdentity = tw("div", "min-w-0");
export const DiningReference = tw("p", "font-semibold");
export const DiningPlacedAt = tw("p", "text-sm text-muted");
export const DiningStatusBadge = tw(Badge, "shrink-0");
export const DiningTagsRow = tw("div", "flex flex-wrap items-center gap-2 text-sm");
export const DiningRoomNote = tw("span", "text-muted");
export const DiningGuestLine = tw("p", "truncate text-sm text-muted");
export const DiningDishList = tw("ul", "flex flex-col divide-y divide-line");
export const DiningDishItem = tw("li", "flex flex-col gap-1 py-2");
export const DiningDishRow = tw("div", "flex items-baseline justify-between gap-3");
export const DiningDishName = tw("span", "font-semibold");
export const DiningDishPrice = tw("span", "shrink-0 text-sm");
export const DiningDishCourse = tw("span", "text-[13px] text-muted");
export const SpecialRequestBox = tw("p", "rounded-lg bg-accent/10 px-2.5 py-1.5 text-sm text-ink");
export const SpecialRequestLabel = tw("span", "font-semibold text-accent");
export const DiningTotal = tw("p", "text-right font-semibold");
