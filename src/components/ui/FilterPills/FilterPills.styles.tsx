import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const FilterGroup = tw("div", "flex flex-wrap gap-2");

export const FilterPillButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200",
    $active
      ? "border-brand bg-brand text-white shadow-[0_6px_16px_rgba(15,92,85,0.22)]"
      : "border-line bg-surface text-muted hover:border-brand/45 hover:bg-brand-soft/45 hover:text-ink",
  ),
);

export const FilterPillCount = tw("span", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
    $active ? "bg-white/20 text-white" : "bg-bg text-muted",
  ),
);
