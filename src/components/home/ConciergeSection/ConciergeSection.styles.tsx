import { ChatCta } from "@/components/chat/ChatCta";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionTitle } from "@/styles/elements";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const ConciergeBanner = tw(
  "section",
  "relative mt-20 scroll-mt-24 overflow-hidden rounded-[28px] bg-brand bg-[radial-gradient(circle_at_top_right,rgba(242,184,114,0.18),transparent_48%)] px-5 py-9 text-white shadow-[0_20px_50px_rgba(11,71,65,0.22)] @xl:px-12 @xl:py-14",
);
export const ConciergeHeader = tw("div", "flex flex-col gap-3 @4xl:flex-row @4xl:items-end @4xl:justify-between");
export const ConciergeEyebrow = tw(Eyebrow, "text-brand-tint");
export const ConciergeTitle = tw(SectionTitle, "max-w-[20ch]");
export const ConciergeSubtitle = tw("p", "max-w-[44ch] text-base leading-relaxed text-brand-pale");
export const ConciergeGrid = tw("ul", "mt-8 grid gap-5 @3xl:grid-cols-3");
export const ConciergeCardFrame = tw(
  Card,
  "border border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/45",
);
export const ConciergeIcon = tw(Icon, "text-gold");
export const ConciergeCardTitle = tw("h3", "mt-3.5 text-lg font-semibold");
export const ConciergeCardText = tw("p", "mt-1.5 text-[15px] leading-relaxed text-brand-pale");

export const ConciergePromptsBox = tw("div", "mt-8 border-t border-white/15 pt-6");
export const ConciergePromptsLabel = tw(
  "p",
  "inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand-tint uppercase",
);
export const ConciergePromptsList = tw("div", "mt-3 flex flex-wrap gap-2.5");
export const ConciergePromptPill = tw(
  ChatCta,
  "inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-brand-deep/80 px-4 py-2 text-left text-sm font-medium text-white transition-all hover:-translate-y-px hover:border-gold/60 hover:bg-brand-deep",
);
export const ConciergePromptIcon = tw(Icon, "shrink-0 text-gold");
export const ConciergeChatButton = tw(
  ChatCta,
  getButtonClassName({ variant: "light", size: "lg", className: "mt-7" }),
);
