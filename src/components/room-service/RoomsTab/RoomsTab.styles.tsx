import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const RoomsStack = tw("div", "flex flex-col gap-5");
export const RoomGrid = tw("ul", "grid grid-cols-1 gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");
export const RoomCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex flex-col gap-3.5 rounded-[26px] p-5 hover:-translate-y-0.5",
);
export const RoomHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const RoomIdentity = tw("div", "flex min-w-0 items-center gap-3");
export const RoomNumberBadge = tw(
  "span",
  "grid h-11 min-w-11 shrink-0 place-items-center rounded-2xl border border-white/80 bg-brand-soft/90 px-2.5 font-serif text-base font-bold text-brand shadow-xs tabular-nums",
);
export const RoomTitleBox = tw("div", "min-w-0");
export const RoomHeadline = tw("p", "truncate font-serif text-lg leading-tight font-semibold text-ink");
export const RoomStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");
export const AssignedText = tw("p", ({ $mine }: { $mine: boolean }) =>
  cn("mt-0.5 text-xs font-semibold wrap-break-word", $mine ? "text-brand" : "text-muted"),
);
export const StayBox = tw(
  "div",
  "relative z-10 rounded-2xl border border-brand/10 bg-white/65 px-3.5 py-2.5 backdrop-blur-xs",
);
export const StayGuest = tw("p", "truncate text-sm font-semibold text-ink");
export const StayCharges = tw("p", "mt-0.5 text-xs font-medium text-muted tabular-nums");
export const RequestChips = tw("ul", "mt-2 flex flex-wrap gap-1.5");
export const RequestChip = tw("li", ({ $done }: { $done: boolean }) =>
  cn(
    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold wrap-anywhere *:shrink-0",
    $done ? "bg-ok/14 text-ok" : "bg-accent/14 text-accent",
  ),
);
export const RoomFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-wrap gap-2 border-t border-brand/10 pt-3 *:flex-1",
);
export const RoomActionBtn = tw("button", ({ $tone = "primary" }: { $tone?: "primary" | "outline" }) =>
  cn(
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition-all duration-150 active:translate-y-0",
    $tone === "primary" &&
      "bg-brand text-white shadow-[0_6px_16px_rgba(15,92,85,0.2)] hover:-translate-y-px hover:bg-brand-deep",
    $tone === "outline" &&
      "border border-brand/25 bg-white/85 text-brand hover:-translate-y-px hover:border-brand hover:bg-brand-soft/60",
  ),
);

export const LastCleanedText = tw("p", "relative z-10 text-xs font-medium text-muted tabular-nums");

export const FormColumn = tw("div", "mx-auto flex w-full max-w-2xl flex-col gap-4");
export const FormTitle = tw("h2", "font-serif text-2xl leading-tight font-semibold text-ink");
export const BackButton = tw(
  "button",
  "inline-flex min-h-11 items-center gap-1.5 self-start rounded-full pr-3 text-sm font-semibold text-brand hover:text-brand-deep disabled:pointer-events-none disabled:opacity-60",
);
export const FormSection = tw("section", "liquid-glass liquid-glass-border flex flex-col gap-3 rounded-[26px] p-5");
export const SectionHead = tw("div", "relative z-10 flex items-baseline justify-between gap-3");
export const SectionHeading = tw("h3", "font-serif text-lg font-semibold text-ink");
export const SectionProgress = tw("span", "text-xs font-semibold text-muted tabular-nums");
export const ChecklistItems = tw("ul", "relative z-10 flex flex-col divide-y divide-brand/10 text-base text-ink");
export const SectionBody = tw("div", "relative z-10 flex flex-col gap-3");
export const HintText = tw("p", "text-sm font-medium text-muted");
export const ProblemText = tw(
  "p",
  "rounded-2xl border border-danger/25 bg-danger-soft/70 px-3.5 py-2.5 text-sm font-medium text-danger-ink",
);
export const DoneText = tw("p", "inline-flex items-center gap-1.5 text-sm font-semibold text-ok");

export const VideoFrame = tw("div", "relative overflow-hidden rounded-2xl bg-ink");
export const VideoPicture = tw("video", "max-h-[60vh] w-full");
export const RecordingClock = tw("p", ({ $ready }: { $ready: boolean }) =>
  cn(
    "absolute top-3 left-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold text-white tabular-nums",
    $ready ? "bg-ok" : "bg-danger-solid",
  ),
);
export const RecordingDot = tw("span", "size-2.5 animate-pulse rounded-full bg-white");
export const ButtonRow = tw("div", "flex flex-wrap gap-2 *:flex-1");
export const UploadBar = tw("progress", "h-2.5 w-full accent-brand");
