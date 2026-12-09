import { ChatCta } from "@/components/chat/ChatCta";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const HeroSection = tw("section", "pt-4 @xl:pt-6");
export const HeroStage = tw(
  "div",
  "group relative overflow-hidden rounded-[32px] border border-line/70 bg-ink shadow-[0_24px_60px_rgba(30,42,40,0.16)]",
);
export const HeroBackdropPhoto = tw(Photo, "absolute inset-0 h-full w-full");
export const HeroScrim = tw(
  "div",
  "pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(14,34,32,0.88)_0%,rgba(15,52,48,0.68)_48%,rgba(14,34,32,0.22)_100%)]",
);
export const HeroContent = tw(
  "div",
  "relative z-10 flex min-h-[430px] flex-col justify-between px-6 pt-7 pb-16 @xl:min-h-[490px] @xl:px-11 @xl:pt-10 @xl:pb-24 @4xl:min-h-[530px] @4xl:px-14",
);
export const HeroBadgeRow = tw("div", "flex flex-wrap items-center gap-2.5");
export const HeroBadge = tw(
  "p",
  "inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md",
);
export const HeroConciergePill = tw(
  "span",
  "inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-brand-deep/75 px-3.5 py-1.5 text-[12px] font-semibold tracking-wide text-gold backdrop-blur-md",
);
export const HeroTitle = tw(
  "h1",
  "mt-6 max-w-[13ch] font-serif text-[42px] leading-[1.03] font-medium tracking-tight text-white @xl:text-6xl @4xl:text-[68px]",
);
export const HeroIntro = tw("p", "mt-5 max-w-[52ch] text-base leading-relaxed text-white/86 @xl:text-lg");
export const HeroActions = tw("div", "mt-7 flex flex-wrap items-center gap-3");
export const HeroChatButton = tw(
  ChatCta,
  getButtonClassName({ variant: "light", size: "lg", className: "shadow-[0_12px_28px_rgba(0,0,0,0.22)]" }),
);
export const HeroRoomsLink = tw(
  "a",
  getButtonClassName({
    variant: "ghost",
    size: "lg",
    className: "border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white",
  }),
);
export const HeroPhotoBadge = tw(
  "div",
  "mt-8 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/20 bg-ink/45 px-4 py-1.5 text-[12px] font-medium tracking-wide text-brand-pale backdrop-blur-md",
);
export const HeroPhotoBadgeIcon = tw(Icon, "shrink-0 text-gold");

/* Floating stay inquiry bar bridging hero & content */
export const InquiryCard = tw(
  "form",
  "relative z-20 mx-2 -mt-10 rounded-[26px] border border-line/90 bg-surface/96 p-5 shadow-[0_22px_54px_rgba(18,38,36,0.13)] backdrop-blur-xl @xl:mx-6 @xl:-mt-14 @xl:p-6 @4xl:mx-10",
);
export const InquiryHeader = tw("div", "flex flex-wrap items-center justify-between gap-2");
export const InquiryHeading = tw("p", "inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand uppercase");
export const InquirySummaryPill = tw(
  "span",
  "inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand tabular-nums",
);
export const InquiryGrid = tw(
  "div",
  "mt-4 grid gap-3.5 @xl:grid-cols-2 @4xl:grid-cols-[1fr_1fr_1.25fr_auto_auto] @4xl:items-end",
);
export const InquiryField = tw("label", "flex flex-col gap-1.5 text-[11px] font-bold tracking-wider text-muted uppercase");
export const InquiryInput = tw(
  "input",
  "h-12 w-full rounded-xl border border-line bg-bg px-3.5 text-[15px] font-medium text-ink transition-colors hover:border-brand/45 focus:border-brand focus:bg-surface focus:outline-none",
);
export const InquirySelectWrap = tw("div", "relative");
export const InquirySelectField = tw("div", "flex flex-col gap-1.5");
export const InquirySelectLabel = tw("span", "text-[11px] font-bold tracking-wider text-muted uppercase");
export const InquirySelectTrigger = tw("button", ({ $open }: { $open: boolean }) =>
  cn(
    "flex h-12 w-full items-center justify-between gap-2 rounded-xl border bg-bg px-3.5 text-left text-[15px] font-medium text-ink transition-colors focus:border-brand focus:outline-none",
    $open ? "border-brand bg-surface" : "border-line hover:border-brand/50",
  ),
);
export const InquirySelectValue = tw("span", "truncate");
export const InquirySelectChevron = tw(Icon, ({ $open }: { $open: boolean }) =>
  cn("shrink-0 text-muted transition-transform duration-200", $open && "rotate-180 text-brand"),
);
export const InquirySelectMenu = tw(
  "ul",
  "absolute inset-x-0 top-full z-30 mt-1.5 max-h-80 min-w-68 overflow-y-auto rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_48px_rgba(30,42,40,0.18)]",
);
export const InquirySelectOption = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
    $active ? "bg-brand-soft text-brand" : "text-ink hover:bg-bg",
  ),
);
export const InquirySelectOptionHeader = tw("span", "flex items-center gap-2");
export const InquirySelectOptionTitle = tw("span", "text-sm font-semibold");
export const InquirySelectOptionTag = tw(
  "span",
  "rounded-full bg-bg px-2 py-0.5 text-[10px] font-bold tracking-wider text-muted uppercase",
);
export const InquirySelectOptionSub = tw("span", "mt-0.5 block text-xs text-muted");
export const InquiryGuestsRow = tw("div", "flex flex-wrap gap-3");
export const InquiryStepperGroup = tw("div", "flex flex-col gap-1.5");
export const InquiryStepperLabel = tw("span", "text-[11px] font-bold tracking-wider text-muted uppercase");
export const InquiryStepperControl = tw(
  "div",
  "inline-flex h-12 items-center gap-2 rounded-xl border border-line bg-bg px-2",
);
export const InquiryStepperButton = tw(
  "button",
  "flex size-8 items-center justify-center rounded-lg text-base font-semibold text-brand transition-colors hover:bg-brand-soft disabled:opacity-35",
);
export const InquiryStepperValue = tw("span", "min-w-5 text-center text-[15px] font-semibold text-ink tabular-nums");
export const InquirySubmitButton = tw(
  "button",
  getButtonClassName({ variant: "primary", size: "lg", className: "h-12 min-h-12 w-full px-6 @4xl:w-auto" }),
);
export const InquiryHint = tw("p", "mt-3.5 text-[13px] text-muted");

/* Highlights bento strip */
export const HighlightsStrip = tw("ul", "mt-7 grid grid-cols-2 gap-3.5 @4xl:grid-cols-4");
export const HighlightCard = tw(
  "li",
  "flex items-center gap-3.5 rounded-[22px] border border-line/85 bg-surface/90 px-4 py-4 shadow-[0_4px_16px_rgba(30,42,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-tint hover:shadow-[0_12px_28px_rgba(30,42,40,0.06)]",
);
export const HighlightIconBox = tw(
  "span",
  "flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand",
);
export const HighlightValue = tw("p", "font-serif text-lg leading-tight font-semibold text-ink");
export const HighlightLabel = tw("p", "mt-0.5 text-[13px] leading-snug text-muted");
