import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const CheckboxLabel = tw("label", ({ $bold }: { $bold?: boolean }) =>
  cn("flex min-h-11 items-center gap-2", $bold && "font-semibold"),
);

export const CheckboxInput = tw("input", "size-5 accent-brand");
