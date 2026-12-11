import { ChatCta } from "@/components/chat/ChatCta";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionTitle } from "@/styles/elements";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const ConciergeBanner = tw(
  "section",
  "relative mt-24 scroll-mt-24 overflow-hidden rounded-[34px] border border-white/25 bg-[radial-gradient(circle_at_top_right,rgba(242,184,114,0.24),transparent_46%),radial-gradient(circle_at_bottom_left,rgba(110,195,184,0.22),transparent_48%),linear-gradient(135deg,rgba(15,92,85,0.92)_0%,rgba(10,66,61,0.96)_60%,rgba(17,84,78,0.9)_100%)] px-5 py-10 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_28px_64px_-14px_rgba(11,71,65,0.36)] backdrop-blur-2xl @xl:mt-28 @xl:px-12 @xl:py-14",
);
export const ConciergeHeader = tw("div", "flex flex-col gap-3 @4xl:flex-row @4xl:items-end @4xl:justify-between");
export const ConciergeEyebrow = tw(Eyebrow, "text-brand-tint");
export const ConciergeTitle = tw(SectionTitle, "max-w-[20ch]");
export const ConciergeSubtitle = tw("p", "max-w-[44ch] text-base leading-relaxed text-brand-pale");
export const ConciergeGrid = tw("ul", "mt-8 grid grid-cols-1 gap-5 @3xl:grid-cols-3");
export const ConciergeCardFrame = tw(
  Card,
  "transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-white/15",
);
export const ConciergeIcon = tw(Icon, "text-gold");
export const ConciergeCardTitle = tw("h3", "mt-3.5 text-lg font-semibold");
export const ConciergeCardText = tw("p", "mt-1.5 text-[15px] leading-relaxed text-brand-pale");

export const ConciergePromptsBox = tw("div", "mt-8 border-t border-white/18 pt-6");
export const ConciergePromptsLabel = tw(
  "p",
  "inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand-tint uppercase",
);
export const ConciergePromptsList = tw("div", "mt-3 flex flex-wrap gap-2.5");
export const ConciergePromptPill = tw(
  ChatCta,
  "liquid-glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-left text-sm font-medium text-white transition-all hover:-translate-y-px hover:border-gold/65 hover:bg-white/20",
);
export const ConciergePromptIcon = tw(Icon, "shrink-0 text-gold");
export const ConciergeChatButton = tw(
  ChatCta,
  getButtonClassName({
    variant: "light",
    size: "lg",
    className: "mt-7 bg-white/92 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_28px_rgba(0,0,0,0.2)] hover:bg-white",
  }),
);
