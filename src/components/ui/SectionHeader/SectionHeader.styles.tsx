import { Eyebrow, SectionTitle } from "@/styles/elements";
import { tw } from "@/styles/tw";

export const SectionHeaderRow = tw(
  "div",
  "flex flex-col gap-3 border-b border-line/75 pb-6 @3xl:flex-row @3xl:items-end @3xl:justify-between",
);
export const SectionEyebrow = tw(
  Eyebrow,
  "inline-flex items-center gap-2 text-brand before:inline-block before:h-px before:w-6 before:bg-accent before:content-['']",
);
export const SectionHeading = tw(SectionTitle, "tracking-tight");
export const SectionDescription = tw("p", "max-w-[46ch] text-[15px] leading-relaxed text-muted");
