import { Eyebrow, SectionTitle } from "@/styles/elements";
import { tw } from "@/styles/tw";

export const SectionHeaderRow = tw("div", "flex flex-wrap items-end justify-between gap-3");
export const SectionEyebrow = tw(Eyebrow, "text-brand");
export const SectionHeading = SectionTitle;
export const SectionDescription = tw("p", "max-w-[40ch] text-muted");
