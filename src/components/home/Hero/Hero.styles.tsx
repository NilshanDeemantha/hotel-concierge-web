import { ChatCta } from "@/components/chat/ChatCta";
import { Photo } from "@/components/ui/Photo";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const HeroSection = tw("section", "grid items-center gap-8 pt-4 @xl:pt-8 @4xl:grid-cols-2 @4xl:gap-14");
export const HeroBadge = tw(
  "p",
  "inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[13px] font-semibold text-brand",
);
export const HeroTitle = tw(
  "h1",
  "mt-5 max-w-[12ch] font-serif text-[44px] leading-[1.05] font-medium tracking-tight @xl:text-6xl @4xl:text-7xl",
);
export const HeroIntro = tw("p", "mt-5 max-w-[46ch] text-lg text-muted");
export const HeroActions = tw("div", "mt-7 flex flex-wrap gap-3");
export const HeroChatButton = tw(ChatCta, getButtonClassName({ variant: "primary", size: "lg" }));
export const HeroRoomsLink = tw("a", getButtonClassName({ variant: "outline", size: "lg" }));
export const HeroPhoto = tw(Photo, "relative h-64 overflow-hidden rounded-[28px] @xl:h-96 @4xl:h-[460px]");
