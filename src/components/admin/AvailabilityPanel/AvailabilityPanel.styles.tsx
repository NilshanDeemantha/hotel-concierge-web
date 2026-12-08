import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

const DAY_STATUS_CLASS: Record<string, string> = {
  booked: "border-danger bg-danger-soft text-danger-ink",
  blocked: "border-line bg-line text-muted",
};

const DAY_FREE_CLASS = "border-line bg-surface";

export const AvailabilityCard = tw(Card, "flex max-w-2xl flex-col gap-4");
export const AvailabilityHeader = tw("div", "flex items-start justify-between gap-3");

export const CalendarNavRow = tw("div", "flex items-center justify-between");
export const CalendarMonthLabel = tw("p", "font-semibold");
export const WeekdayRow = tw("div", "grid grid-cols-7 gap-1 text-center text-xs text-muted");
export const DaysGrid = tw("div", "grid grid-cols-7 gap-1");

export const DayCellButton = tw("button", ({ $status, $selected }: { $status?: string; $selected?: boolean }) =>
  cn(
    "min-h-11 rounded-lg border text-sm",
    $status ? (DAY_STATUS_CLASS[$status] ?? DAY_FREE_CLASS) : DAY_FREE_CLASS,
    $selected && "ring-2 ring-brand",
  ),
);

export const LegendList = tw("ul", "flex flex-wrap gap-3 text-xs text-muted");
export const LegendItem = tw("li", "flex items-center gap-1.5");
export const LegendSwatch = tw("span", ({ $status }: { $status: string }) =>
  cn("size-3 rounded border", DAY_STATUS_CLASS[$status] ?? DAY_FREE_CLASS),
);

export const TakenSection = tw("section", "flex flex-col gap-1.5");
export const SubSectionTitle = tw("h3", "text-sm font-semibold");
export const TakenList = tw("ul", "flex flex-col gap-1 text-sm");
export const TakenDayLabel = tw("span", "font-semibold");
export const TakenDayNote = tw("span", "text-muted");

export const AvailabilityFormRoot = tw("form", "flex flex-col gap-4 border-t border-line pt-4");
export const AvailabilityFieldsGrid = tw("div", "grid gap-4 @xl:grid-cols-2");
export const ApplyAvailabilityButton = tw(Button, "@xl:w-auto");
