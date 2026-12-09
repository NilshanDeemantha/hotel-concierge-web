import { tw } from "@/styles/tw";

export const SiteShift = tw("div", ({ $shifted }: { $shifted: boolean }) => ($shifted ? "lg:mr-[380px]" : undefined));
export const SiteContainer = tw("div", "@container mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col");
