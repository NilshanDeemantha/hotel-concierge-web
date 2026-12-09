import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/styles/elements";
import { tw } from "@/styles/tw";

export const SidePanelPhoto = tw(Photo, "relative hidden min-h-[640px] overflow-hidden rounded-[28px] @4xl:block");
export const SidePanelCaption = tw("div", "absolute bottom-6 left-6 max-w-[380px] rounded-[20px] bg-bg p-7");
export const SidePanelEyebrow = tw(Eyebrow, "text-brand");
export const SidePanelTitle = tw("p", "mt-2.5 font-serif text-[32px] leading-[1.1] font-medium");
