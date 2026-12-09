import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Photo } from "@/components/ui/Photo";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const RoomsStack = tw("div", "flex flex-col gap-4");
export const RoomGrid = tw("ul", "grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3");

export const RoomCardFrame = tw(Card, "flex flex-col gap-2");
export const RoomCardHeader = tw("div", "flex items-start justify-between gap-3");
export const RoomCardTitle = tw("p", "text-[15px] font-semibold");
export const RoomCardType = tw("p", "text-xs text-muted");
export const RoomCardPricing = tw("div", "flex shrink-0 flex-col items-end gap-0.5 text-right");
export const RoomCardOldPriceRow = tw("div", "flex items-center gap-1.5");
export const RoomCardOldPrice = tw("span", "text-xs font-medium text-muted line-through tabular-nums");
export const RoomCardDiscountBadge = tw(Badge, "px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase");
export const RoomCardPrice = tw("p", "text-base font-bold text-brand-deep tabular-nums");
export const RoomCardBoardRates = tw("p", "text-[11px] font-medium whitespace-nowrap text-muted tabular-nums");
export const InactiveBadge = tw(Badge, "mt-1 px-3 py-0.5 text-sm font-normal");
export const RoomCardTimes = tw("p", "text-xs text-muted");
export const RoomAmenityList = tw("ul", "flex flex-wrap gap-1.5");
export const RoomAmenityBadge = tw(Badge, "font-normal");
export const RoomNoticeBox = tw("p", "rounded-lg bg-bg px-2.5 py-1.5 text-xs text-muted");
export const RoomCardActions = tw("div", "mt-auto flex gap-2");

export const RoomFormCard = tw(Card, "max-w-4xl");
export const RoomFormRoot = tw("form", "flex flex-col gap-5");
export const RoomFormGrid = tw("div", "grid gap-4 @xl:grid-cols-2");
export const DiscountPreviewField = tw("label", "flex flex-col gap-1.5 text-sm font-semibold");
export const DiscountPreviewBox = tw(
  "div",
  "relative flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-line bg-brand-soft/35 px-3.5",
);
export const DiscountPreviewInput = tw(
  "input",
  "w-full cursor-not-allowed bg-transparent text-base font-bold text-brand-deep tabular-nums outline-none",
);
export const DiscountPreviewBadge = tw(
  Badge,
  "shrink-0 px-2.5 py-1 text-xs font-bold tracking-wide whitespace-nowrap uppercase",
);
export const DiscountFieldError = tw("span", "text-[13px] font-normal text-danger-ink");
export const DiscountFieldHint = tw("span", "text-[13px] font-normal text-muted");
export const RoomTimesNotice = tw(StatusNotice, "@xl:col-span-2");
export const RoomFormActions = tw("div", "flex gap-3");
export const RoomSaveButton = tw(Button, "@xl:w-auto");

export const RoomFieldset = tw("fieldset", "flex flex-col gap-3");
export const AmenitiesHeaderBar = tw(
  "div",
  "flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-line bg-bg/70 p-4",
);
export const RoomLegend = tw("legend", "text-sm font-semibold text-ink");
export const AmenitiesHint = tw("p", "mt-0.5 text-xs leading-relaxed text-muted");
export const AmenitiesHeaderActions = tw("div", "flex flex-wrap items-center gap-2");
export const AmenitiesGroupsList = tw("div", "grid gap-3 @2xl:grid-cols-2");
export const AmenitiesGroupCard = tw(
  "div",
  "flex flex-col gap-2.5 rounded-2xl border border-line/90 bg-bg/45 p-3.5",
);
export const AmenitiesGroupTitle = tw(
  "p",
  "flex items-center justify-between border-b border-line/80 pb-2 text-xs font-bold tracking-wider text-brand uppercase",
);
export const AmenitiesGroupGrid = tw("div", "grid grid-cols-1 gap-1.5 @md:grid-cols-2");

export const PhotoThumbsGrid = tw("ul", "grid grid-cols-4 gap-2 @xl:grid-cols-6");
export const PhotoThumbItem = tw("li", "relative");
export const PhotoThumbFrame = tw(Photo, "relative aspect-square overflow-hidden rounded-lg");
export const PhotoRemoveButton = tw(
  "button",
  "absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-black/60 text-sm leading-none text-white",
);
export const PhotoUploadLabel = tw(
  "label",
  getButtonClassName({ variant: "outline", size: "sm", className: "cursor-pointer self-start" }),
);
export const HiddenFileInput = tw("input", "sr-only");
