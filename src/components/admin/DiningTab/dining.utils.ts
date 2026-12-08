import type { FilterOption } from "@/components/ui/FilterPills";
import { DINING_TEXT } from "@/content/admin/dining";
import type { BadgeVariant } from "@/styles/primitives";

export const DINING_STATUS_BADGE: Record<string, BadgeVariant> = {
  requested: "brand",
  served: "neutral",
  cancelled: "muted",
};

export const DINING_FILTER_OPTIONS: ReadonlyArray<FilterOption> = [
  { value: "all", label: DINING_TEXT.all },
  ...Object.entries(DINING_TEXT.statuses).map(([value, label]) => ({ value, label })),
];
