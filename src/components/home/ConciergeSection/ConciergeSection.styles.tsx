import { ChatCta } from "@/components/chat/ChatCta";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionTitle } from "@/styles/elements";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const ConciergeBanner = tw(
  "section",
  "mt-18 scroll-mt-6 rounded-[28px] bg-brand px-5 py-8 text-white @xl:px-12 @xl:py-14",
);
export const ConciergeEyebrow = tw(Eyebrow, "text-brand-tint");
export const ConciergeTitle = tw(SectionTitle, "max-w-[20ch]");
export const ConciergeGrid = tw("ul", "mt-8 grid gap-5 @3xl:grid-cols-3");
export const ConciergeChatButton = tw(ChatCta, getButtonClassName({ variant: "light", size: "lg", className: "mt-7" }));
export const ConciergeIcon = tw(Icon, "text-gold");
export const ConciergeCardTitle = tw("h3", "mt-3.5 text-lg font-semibold");
export const ConciergeCardText = tw("p", "mt-1.5 text-[15px] text-brand-pale");
