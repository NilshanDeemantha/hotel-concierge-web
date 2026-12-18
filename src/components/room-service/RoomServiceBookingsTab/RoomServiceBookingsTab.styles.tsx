import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const RoomServiceStack = tw("div", "flex flex-col gap-5");
export const RoomServiceGrid = tw("ul", "grid grid-cols-1 gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");

export const RoomServiceCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex flex-col gap-3.5 rounded-[26px] p-5 hover:-translate-y-0.5",
);
export const RoomServiceHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const RoomServiceIdentity = tw("div", "flex min-w-0 items-center gap-3");
export const RoomNumberBadge = tw(
  "span",
  "grid h-11 min-w-11 shrink-0 place-items-center rounded-2xl border border-white/80 bg-brand-soft/90 px-2.5 font-serif text-base font-bold text-brand shadow-xs tabular-nums",
);
export const RoomServiceTitleBox = tw("div", "min-w-0");
export const RoomServiceHeadline = tw("p", "truncate font-serif text-lg leading-tight font-semibold text-ink");
export const RoomServiceSubline = tw("p", "mt-0.5 truncate text-xs font-medium text-muted tabular-nums");
export const RoomServiceStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");

export const RoomServiceMetaBox = tw(
  "div",
  "relative z-10 flex flex-col gap-2 rounded-2xl border border-brand/10 bg-white/65 p-3.5 backdrop-blur-xs",
);
export const RoomServiceMetaLine = tw(
  "p",
  "inline-flex items-center gap-1.5 text-xs font-medium text-muted tabular-nums",
);
export const RoomServiceChipsRow = tw("div", "flex flex-wrap items-center gap-1.5");
export const RoomServiceBrandIcon = tw(Icon, "shrink-0 text-brand");

export const ChargesPreviewBox = tw(
  "div",
  "relative z-10 flex flex-col gap-1.5 rounded-2xl border border-line bg-surface/80 p-3",
);
export const ChargesPreviewHeader = tw(
  "div",
  "flex items-center justify-between gap-2 text-[11px] font-bold tracking-wider text-muted uppercase",
);
export const ChargesPreviewList = tw("ul", "flex flex-col gap-1");
export const ChargesPreviewItem = tw(
  "li",
  "flex items-baseline justify-between gap-2 text-xs font-medium text-ink",
);
export const ChargesPreviewLabel = tw("span", "truncate");
export const ChargesPreviewAmount = tw("span", "shrink-0 font-semibold text-brand-deep tabular-nums");
export const ChargesMoreHint = tw("p", "text-[11px] font-medium text-muted");
export const ChargesEmptyText = tw("p", "text-xs font-medium text-muted");

export const RoomServiceFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-col gap-2.5 border-t border-brand/10 pt-3",
);
export const RoomServiceTotalRow = tw("div", "flex items-baseline justify-between gap-2");
export const RoomServiceTotalLabel = tw("span", "text-xs font-semibold tracking-wider text-muted uppercase");
export const RoomServiceTotalAmount = tw("p", "text-lg font-bold text-brand-deep tabular-nums");
export const RoomServiceInfoNote = tw(
  "p",
  "rounded-xl border border-brand/10 bg-white/60 px-3 py-2 text-xs font-medium text-muted",
);
export const RoomServiceActionBtn = tw(
  "button",
  ({ $tone = "primary" }: { $tone?: "primary" | "outline" }) =>
    cn(
      "inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all duration-150 active:translate-y-0 disabled:pointer-events-none disabled:opacity-55",
      $tone === "primary" &&
        "bg-brand text-white shadow-[0_6px_16px_rgba(15,92,85,0.2)] hover:-translate-y-px hover:bg-brand-deep",
      $tone === "outline" &&
        "border border-brand/25 bg-white/85 text-brand hover:-translate-y-px hover:border-brand hover:bg-brand-soft/60",
    ),
);
