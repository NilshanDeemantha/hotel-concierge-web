import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const PayWrapper = tw("div", "flex flex-col gap-1.5 text-[13px] text-muted");

export const PayStatusPill = tw("span", ({ $tone = "neutral" }: { $tone?: "brand" | "neutral" }) =>
  cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-4 font-semibold",
    $tone === "brand" ? "bg-brand-soft text-brand" : "bg-line",
  ),
);

export const PayActionLink = tw(
  "a",
  "inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-4 text-[15px] font-semibold text-white",
);
