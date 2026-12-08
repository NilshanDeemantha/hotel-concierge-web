import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const FilterGroup = tw("div", "flex flex-wrap gap-2");

export const FilterPillButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "min-h-11 rounded-full border border-line px-4 font-semibold",
    $active ? "bg-brand-soft text-brand" : "text-muted",
  ),
);
