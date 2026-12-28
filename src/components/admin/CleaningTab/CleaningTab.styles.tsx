import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";

export const CleaningStack = tw("div", "flex flex-col gap-5");
export const CleaningGrid = tw("ul", "grid grid-cols-1 items-start gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");
export const CleaningCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border flex flex-col gap-3.5 rounded-[26px] p-5",
);
export const CleaningHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const CleaningTitleBox = tw("div", "min-w-0");
export const CleaningTitle = tw("p", "font-serif text-lg leading-tight font-semibold text-ink");
export const CleaningSubline = tw("p", "mt-0.5 text-xs font-medium text-muted tabular-nums");
export const CleaningStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");
export const CleaningFacts = tw("div", "relative z-10 flex flex-col gap-1 text-xs font-medium text-muted tabular-nums");
export const CleaningBody = tw("div", "relative z-10 flex flex-col gap-3");
export const CleaningVideoFrame = tw("div", "overflow-hidden rounded-2xl bg-ink");
export const CleaningVideoPlayer = tw("video", "max-h-[60vh] w-full");
export const CleaningProblem = tw("p", "text-sm font-medium text-danger-ink");
export const CleaningNote = tw(
  "p",
  "rounded-2xl border border-danger/25 bg-danger-soft/70 px-3.5 py-2.5 text-sm font-medium text-danger-ink",
);
export const CleaningHint = tw("p", "text-sm font-medium text-muted");
export const AssignCard = tw("li", "liquid-glass liquid-glass-border relative rounded-[26px] p-5");
export const AssignMeta = tw("div", "mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1");
export const CleaningActions = tw("div", "flex gap-2 *:flex-1");
export const SendBackForm = tw("form", "flex flex-col gap-3");
