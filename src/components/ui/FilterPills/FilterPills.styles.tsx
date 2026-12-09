import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const FilterGroup = tw("div", "flex flex-wrap gap-2");

export const FilterPillButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-200 hover:-translate-y-px",
    $active
      ? "liquid-glass-accent text-white"
      : "liquid-glass-pill text-ink/80 hover:text-brand",
  ),
);

export const FilterPillCount = tw("span", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
    $active ? "bg-white/22 text-white" : "bg-brand-soft/80 text-brand",
  ),
);
