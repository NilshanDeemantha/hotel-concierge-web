import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const RoomsStack = tw("div", "flex flex-col gap-5");
export const RoomGrid = tw("ul", "grid grid-cols-1 gap-5 @2xl:grid-cols-2 @6xl:grid-cols-3");

export const AddRoomButton = tw(
  "button",
  getButtonClassName({
    variant: "primary",
    size: "sm",
    className: "liquid-glass-accent whitespace-nowrap",
  }),
);

export const RoomCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex flex-col gap-3.5 rounded-[28px] p-4 hover:-translate-y-0.5 @xl:p-5",
);
export const RoomCardHeader = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const RoomCardIdentity = tw("div", "min-w-0");
export const RoomCardEyebrow = tw("p", "text-[11px] font-bold tracking-wider text-brand uppercase");
export const RoomCardTitle = tw("p", "mt-0.5 font-serif text-xl leading-snug font-semibold text-ink tabular-nums");
export const RoomCardMetaRow = tw(
  "div",
  "relative z-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-ink",
);
export const RoomCardTimes = tw("span", "inline-flex items-center gap-1 text-xs text-muted tabular-nums");
export const StatusPill = tw(Badge, "shrink-0 whitespace-nowrap");

export const RoomCardPriceBox = tw(
  "div",
  "relative z-10 flex flex-col gap-1 rounded-2xl border border-brand/12 bg-white/65 px-3.5 py-2.5 backdrop-blur-xs",
);
export const RoomCardOldPriceRow = tw("div", "flex flex-wrap items-center gap-1.5");
export const RoomCardOldPrice = tw("span", "text-xs font-medium text-muted line-through tabular-nums");
export const RoomCardDiscountBadge = tw(Badge, "px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase");
export const RoomCardPrice = tw("p", "text-xl leading-tight font-bold text-brand-deep tabular-nums");
export const RoomCardBoardStrip = tw(
  "div",
  "mt-1 grid grid-cols-2 gap-2 border-t border-brand/10 pt-2 text-[11px]",
);
export const RoomCardBoardItem = tw("div", "flex flex-col");
export const RoomCardBoardLabel = tw("span", "font-medium text-muted");
export const RoomCardBoardValue = tw("span", "font-bold text-ink tabular-nums");

export const RoomAmenityList = tw("ul", "relative z-10 flex flex-wrap items-center gap-1.5");
export const RoomAmenityBadge = tw(Badge, "font-medium backdrop-blur-xs");
export const AmenitiesToggleButton = tw(
  "button",
  "inline-flex items-center rounded-full border border-brand/20 bg-brand-soft/80 px-2.5 py-0.5 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft",
);
export const RoomNoticeBox = tw(
  "p",
  "relative z-10 rounded-xl border border-brand/12 bg-white/60 px-3 py-2 text-xs text-ink/80",
);
export const RoomCardActions = tw("div", "relative z-10 mt-auto flex items-center gap-2 pt-2");
export const RoomEditButton = tw(
  "button",
  getButtonClassName({
    variant: "outline",
    size: "sm",
    className: "min-h-10 flex-1 bg-white/65 text-xs backdrop-blur-xs",
  }),
);
export const RoomAvailabilityButton = tw(
  "button",
  getButtonClassName({
    variant: "primary",
    size: "sm",
    className: "liquid-glass-accent min-h-10 flex-1 text-xs",
  }),
);

export const RoomFormCard = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong w-full rounded-[28px] p-5 @xl:p-7",
);
export const RoomFormRoot = tw("form", "relative z-10 flex flex-col gap-6");
export const RoomFormHeader = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-3 border-b border-brand/12 pb-4",
);
export const RoomFormSection = tw("section", "flex flex-col gap-3.5");
export const RoomFormSectionTitle = tw(
  "h3",
  "text-xs font-bold tracking-widest text-brand uppercase",
);
export const RoomFormGrid = tw("div", "grid grid-cols-1 gap-4 @xl:grid-cols-2");
export const DiscountPreviewField = tw("label", "flex flex-col gap-1.5 text-sm font-semibold");
export const DiscountPreviewBox = tw(
  "div",
  "relative flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-brand/18 bg-brand-soft/40 px-3.5 focus-within:border-brand",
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
export const RoomFormActions = tw(
  "div",
  "flex flex-wrap items-center gap-3 border-t border-brand/12 pt-5",
);
export const RoomSaveButton = tw(
  Button,
  "liquid-glass-accent @xl:w-auto",
);

export const RoomFieldset = tw("fieldset", "flex flex-col gap-3");
export const AmenitiesHeaderBar = tw(
  "div",
  "flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-brand/12 bg-white/65 p-4 backdrop-blur-xs",
);
export const RoomLegend = tw("legend", "text-sm font-semibold text-ink");
export const AmenitiesHint = tw("p", "mt-0.5 text-xs leading-relaxed text-muted");
export const AmenitiesHeaderActions = tw("div", "flex flex-wrap items-center gap-2");
export const AmenitiesGroupsList = tw("div", "grid grid-cols-1 gap-3 @2xl:grid-cols-2");
export const AmenitiesGroupCard = tw(
  "div",
  "flex flex-col gap-2.5 rounded-2xl border border-brand/12 bg-white/55 p-3.5 backdrop-blur-xs",
);
export const AmenitiesGroupTitle = tw(
  "p",
  "flex items-center justify-between border-b border-brand/10 pb-2 text-xs font-bold tracking-wider text-brand uppercase",
);
export const AmenitiesGroupGrid = tw("div", "grid grid-cols-1 gap-1.5 @md:grid-cols-2");

export const PhotoThumbsGrid = tw("ul", "grid grid-cols-3 gap-2.5 @sm:grid-cols-4 @xl:grid-cols-6");
export const PhotoThumbItem = tw("li", "relative");
export const PhotoThumbFrame = tw(
  Photo,
  "relative aspect-square overflow-hidden rounded-xl border border-white/80 shadow-xs",
);
export const PhotoRemoveButton = tw(
  "button",
  "absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-ink/75 text-sm leading-none text-white backdrop-blur-xs transition-transform hover:scale-110",
);
export const PhotoUploadLabel = tw(
  "label",
  getButtonClassName({ variant: "outline", size: "sm", className: "cursor-pointer self-start bg-white/70 backdrop-blur-xs" }),
);
export const HiddenFileInput = tw("input", "sr-only");
