import { Button } from "@/components/ui/Button";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

const DAY_STATUS_CLASS: Record<string, string> = {
  booked: "border-danger/45 bg-danger-soft text-danger-ink font-semibold",
  blocked: "border-brand/15 bg-line/80 text-muted",
};

const DAY_FREE_CLASS = "border-white/85 bg-white/80 text-ink hover:border-brand/40 hover:bg-white";

export const AvailabilityCard = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong flex w-full flex-col gap-5 rounded-[28px] p-5 @xl:p-7",
);
export const AvailabilityHeader = tw(
  "div",
  "relative z-10 flex flex-wrap items-start justify-between gap-3 border-b border-brand/12 pb-4",
);
export const AvailabilityTitleGroup = tw("div", "min-w-0");
export const AvailabilitySubtitle = tw("p", "mt-0.5 text-xs font-medium text-muted");
export const AvailabilityBody = tw(
  "div",
  "relative z-10 grid grid-cols-1 gap-6 @4xl:grid-cols-[1.15fr_1fr] @4xl:items-start",
);
export const CalendarColumn = tw(
  "div",
  "flex flex-col gap-4 rounded-2xl border border-brand/12 bg-white/55 p-4 backdrop-blur-xs",
);

export const CalendarNavRow = tw("div", "flex items-center justify-between gap-2");
export const CalendarStepBtn = tw(
  "button",
  "liquid-glass-pill flex size-9 items-center justify-center rounded-full text-brand transition-transform hover:scale-105",
);
export const CalendarMonthLabel = tw("p", "font-serif text-lg font-semibold text-ink");
export const WeekdayRow = tw(
  "div",
  "grid grid-cols-7 gap-1.5 text-center text-[11px] font-bold tracking-wider text-muted uppercase",
);
export const DaysGrid = tw("div", "grid grid-cols-7 gap-1.5");

export const DayCellButton = tw("button", ({ $status, $selected }: { $status?: string; $selected?: boolean }) =>
  cn(
    "min-h-11 rounded-xl border text-sm font-medium tabular-nums transition-all",
    $status ? (DAY_STATUS_CLASS[$status] ?? DAY_FREE_CLASS) : DAY_FREE_CLASS,
    $selected && "border-brand ring-2 ring-brand ring-offset-1",
  ),
);

export const LegendList = tw("ul", "flex flex-wrap gap-3 pt-1 text-xs font-medium text-muted");
export const LegendItem = tw("li", "flex items-center gap-1.5");
export const LegendSwatch = tw("span", ({ $status }: { $status: string }) =>
  cn("size-3.5 rounded-md border", DAY_STATUS_CLASS[$status] ?? DAY_FREE_CLASS),
);

export const TakenSection = tw(
  "section",
  "flex flex-col gap-2 border-t border-brand/10 pt-3.5",
);
export const SubSectionTitle = tw("h3", "text-xs font-bold tracking-widest text-brand uppercase");
export const TakenList = tw("ul", "flex flex-col gap-1.5 text-xs text-ink");
export const TakenDayLabel = tw("span", "font-semibold tabular-nums");
export const TakenDayNote = tw("span", "text-muted");

export const AvailabilityFormRoot = tw(
  "form",
  "flex flex-col gap-4 rounded-2xl border border-brand/12 bg-white/60 p-4 backdrop-blur-xs @xl:p-5",
);
export const AvailabilityFieldsGrid = tw("div", "grid grid-cols-1 gap-4 @xl:grid-cols-2");
export const ApplyAvailabilityButton = tw(Button, "liquid-glass-accent @xl:w-auto");
