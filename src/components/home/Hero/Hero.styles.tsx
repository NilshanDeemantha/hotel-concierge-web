import { ChatCta } from "@/components/chat/ChatCta";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const HeroSection = tw("section", "pt-4 @xl:pt-6");
export const HeroStage = tw(
  "div",
  "group relative overflow-hidden rounded-[34px] border border-white/60 bg-ink shadow-[0_28px_68px_-16px_rgba(18,38,36,0.26)] ring-1 ring-white/40",
);
export const HeroBackdropPhoto = tw(Photo, "absolute inset-0 h-full w-full");
export const HeroScrim = tw(
  "div",
  "pointer-events-none absolute inset-0 bg-[linear-gradient(108deg,rgba(12,34,32,0.84)_0%,rgba(15,58,54,0.62)_48%,rgba(12,34,32,0.18)_100%)]",
);
export const HeroContent = tw(
  "div",
  "relative z-10 flex min-h-[430px] flex-col justify-between px-6 pt-7 pb-16 @xl:min-h-[490px] @xl:px-11 @xl:pt-10 @xl:pb-24 @4xl:min-h-[540px] @4xl:px-14",
);
export const HeroBadgeRow = tw("div", "flex flex-wrap items-center gap-2.5");
export const HeroBadge = tw(
  "p",
  "liquid-glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold text-white",
);
export const HeroConciergePill = tw(
  "span",
  "liquid-glass-dark inline-flex items-center gap-1.5 rounded-full border-gold/45 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-gold",
);
export const HeroTitle = tw(
  "h1",
  "mt-6 max-w-[13ch] font-serif text-[42px] leading-[1.03] font-medium tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.22)] @xl:text-6xl @4xl:text-[68px]",
);
export const HeroIntro = tw("p", "mt-5 max-w-[52ch] text-base leading-relaxed text-white/88 @xl:text-lg");
export const HeroActions = tw("div", "mt-7 flex flex-wrap items-center gap-3");
export const HeroChatButton = tw(
  ChatCta,
  getButtonClassName({
    variant: "light",
    size: "lg",
    className:
      "bg-white/92 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,1),0_14px_30px_rgba(0,0,0,0.22)] hover:bg-white",
  }),
);
export const HeroRoomsLink = tw(
  "a",
  getButtonClassName({
    variant: "ghost",
    size: "lg",
    className: "liquid-glass-dark text-white hover:bg-white/22 hover:text-white",
  }),
);
export const HeroPhotoBadge = tw(
  "div",
  "liquid-glass-dark mt-8 inline-flex w-fit max-w-full items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-medium tracking-wide text-brand-pale",
);
export const HeroPhotoBadgeIcon = tw(Icon, "shrink-0 text-gold");

/* Floating Liquid Glass stay inquiry bar bridging hero & content */
export const InquiryCard = tw(
  "form",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong relative z-20 mx-2 -mt-10 rounded-[28px] p-5 @xl:mx-6 @xl:-mt-14 @xl:p-6 @4xl:mx-10",
);
export const InquiryHeader = tw(
  "div",
  "relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-brand/12 pb-3.5",
);
export const InquiryHeading = tw(
  "p",
  "inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/90 px-3.5 py-1.5 text-xs font-bold tracking-wider text-brand-deep uppercase shadow-xs",
);
export const InquirySummaryPill = tw(
  "span",
  "inline-flex items-center rounded-full border border-brand/18 bg-brand-soft/95 px-3.5 py-1.5 text-xs font-bold text-brand-deep tabular-nums shadow-xs",
);
export const InquiryGrid = tw(
  "div",
  "relative z-20 mt-4 grid grid-cols-1 gap-3.5 @xl:grid-cols-6 @xl:items-end @6xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)_auto_auto]",
);
export const InquiryField = tw(
  "label",
  "flex min-w-0 flex-col gap-1.5 text-[11px] font-bold tracking-wider text-ink/80 uppercase @xl:col-span-3 @3xl:col-span-2 @6xl:col-span-1",
);
export const InquiryInput = tw(
  "input",
  "h-12 w-full min-w-0 rounded-xl border border-brand/18 bg-white/85 px-3.5 text-[15px] font-medium text-ink shadow-[inset_0_1px_2px_rgba(18,38,36,0.05)] backdrop-blur-sm transition-all hover:border-brand/45 focus:border-brand focus:bg-white focus:outline-none",
);
export const InquirySelectWrap = tw("div", "relative");
export const InquirySelectField = tw(
  "div",
  "flex min-w-0 flex-col gap-1.5 @xl:col-span-6 @3xl:col-span-2 @6xl:col-span-1",
);
export const InquirySelectLabel = tw("span", "text-[11px] font-bold tracking-wider text-ink/80 uppercase");
export const InquirySelectTrigger = tw("button", ({ $open }: { $open: boolean }) =>
  cn(
    "flex h-12 w-full items-center justify-between gap-2 rounded-xl border px-3.5 text-left text-[15px] font-medium text-ink shadow-[inset_0_1px_2px_rgba(18,38,36,0.05)] backdrop-blur-sm transition-all focus:border-brand focus:outline-none",
    $open ? "border-brand bg-white" : "border-brand/18 bg-white/85 hover:border-brand/45",
  ),
);
export const InquirySelectValue = tw("span", "truncate");
export const InquirySelectChevron = tw(Icon, ({ $open }: { $open: boolean }) =>
  cn("shrink-0 text-muted transition-transform duration-200", $open && "rotate-180 text-brand"),
);
export const InquirySelectMenuPositioner = tw(
  "div",
  "absolute inset-x-0 top-full z-30 mt-2 @3xl:right-0 @3xl:left-auto @3xl:w-72 @6xl:right-auto @6xl:left-0",
);
export const InquirySelectMenuSurface = tw(
  "div",
  "liquid-glass-strong liquid-glass-border-strong overflow-hidden rounded-[22px]",
);
export const InquirySelectMenu = tw(
  "ul",
  "relative z-10 max-h-80 overflow-y-auto p-1.5",
);
export const InquirySelectOption = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
    $active ? "bg-brand-soft/90 text-brand" : "text-ink hover:bg-white/75",
  ),
);
export const InquirySelectOptionHeader = tw("span", "flex flex-wrap items-center gap-1.5");
export const InquirySelectOptionTitle = tw("span", "text-sm font-semibold");
export const InquirySelectOptionTag = tw(
  "span",
  "rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold tracking-wider text-muted uppercase",
);
export const InquirySelectOptionSub = tw("span", "mt-0.5 flex flex-wrap items-baseline gap-1.5 text-xs text-muted");
export const InquirySelectOptionNewPrice = tw("span", "text-sm font-bold text-brand-deep tabular-nums");
export const InquirySelectOptionOldPrice = tw("span", "text-[11px] font-medium text-muted line-through tabular-nums");
export const InquirySelectOptionDiscount = tw(
  "span",
  "rounded-full bg-accent/12 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-accent uppercase tabular-nums",
);
export const InquiryGuestsRow = tw(
  "div",
  "grid grid-cols-2 gap-3 @xl:col-span-6 @3xl:col-span-4 @3xl:flex @3xl:flex-nowrap @3xl:items-end @6xl:col-span-1",
);
export const InquiryStepperGroup = tw("div", "flex flex-col gap-1.5");
export const InquiryStepperLabel = tw("span", "text-[11px] font-bold tracking-wider text-ink/80 uppercase");
export const InquiryStepperControl = tw(
  "div",
  "inline-flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-brand/18 bg-white/85 px-2 shadow-[inset_0_1px_2px_rgba(18,38,36,0.05)] backdrop-blur-sm @3xl:w-auto @3xl:justify-center",
);
export const InquiryStepperButton = tw(
  "button",
  "flex size-8 items-center justify-center rounded-lg text-base font-semibold text-brand transition-colors hover:bg-brand-soft/80 disabled:opacity-35",
);
export const InquiryStepperValue = tw("span", "min-w-5 text-center text-[15px] font-semibold text-ink tabular-nums");
export const InquirySubmitButton = tw(
  "button",
  getButtonClassName({
    variant: "primary",
    size: "lg",
    className:
      "liquid-glass-accent h-12 min-h-12 w-full shrink-0 px-6 whitespace-nowrap @xl:col-span-6 @3xl:col-span-2 @6xl:col-span-1 @6xl:w-auto",
  }),
);
export const InquiryHint = tw("p", "relative z-10 mt-3.5 text-[13px] font-medium text-ink/75");

/* Highlights Liquid Glass bento strip */
export const HighlightsStrip = tw("ul", "mt-7 grid grid-cols-2 gap-3.5 @4xl:grid-cols-4");
export const HighlightCard = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex items-center gap-3.5 rounded-[24px] px-4 py-4 hover:-translate-y-0.5",
);
export const HighlightIconBox = tw(
  "span",
  "flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/75 bg-brand-soft/85 text-brand shadow-xs",
);
export const HighlightValue = tw("p", "font-serif text-lg leading-tight font-semibold text-ink");
export const HighlightLabel = tw("p", "mt-0.5 text-[13px] leading-snug text-muted");
