import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const ContactGrid = tw("ul", "mt-7 grid gap-5 @xl:grid-cols-2 @5xl:grid-cols-4");
export const ContactCardFrame = tw(
  Card,
  "transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-tint hover:shadow-[0_12px_28px_rgba(30,42,40,0.06)]",
);
export const ContactIconBadge = tw(
  "span",
  "inline-flex size-10 items-center justify-center rounded-full bg-brand-soft text-brand",
);
export const ContactIcon = tw(Icon, "text-brand");
export const ContactCardLabel = tw("h3", "mt-3.5 text-xs font-bold tracking-widest text-muted uppercase");
export const ContactCardBody = tw("div", "mt-1.5 text-[15px] leading-relaxed");
export const ContactLink = tw("a", ({ $wrap }: { $wrap?: boolean }) =>
  cn("font-semibold text-brand underline-offset-4 hover:underline", $wrap && "break-words"),
);

export const DirectionsCard = tw(Card, "mt-5 flex flex-wrap items-center justify-between gap-5");
export const DirectionsTitle = tw("h3", "font-serif text-[22px] font-semibold text-ink");
export const DirectionsList = tw("ul", "mt-3 space-y-2.5 text-[15px]");
export const DirectionsItem = tw("li", "flex flex-wrap items-center gap-2");
export const DirectionsTimeBadge = tw(Badge, "px-2.5 py-0.5 text-xs tabular-nums");
export const DirectionsPlace = tw("span", "font-semibold text-ink");
export const DirectionsHow = tw("span", "text-muted");
export const DirectionsButton = tw("a", getButtonClassName({ variant: "outline", size: "lg" }));

/* Collapsible cancellation policy card */
export const PolicyCard = tw("div", "mt-5 overflow-hidden rounded-[20px] border border-line bg-surface");
export const PolicyToggleButton = tw(
  "button",
  "flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-bg/60",
);
export const PolicyToggleLeft = tw("div", "flex items-start gap-3.5");
export const PolicyIconBox = tw(
  "span",
  "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand",
);
export const PolicyTitle = tw("h3", "font-serif text-[22px] leading-snug font-semibold text-ink");
export const PolicySubtitle = tw("p", "mt-1 text-sm text-muted");
export const PolicyChevronWrap = tw("span", ({ $open }: { $open: boolean }) =>
  cn(
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-xs font-semibold text-brand transition-colors",
    $open && "border-brand-tint bg-brand-soft",
  ),
);
export const PolicyChevronIcon = tw(Icon, ({ $open }: { $open: boolean }) =>
  cn("transition-transform duration-200", $open && "rotate-180"),
);
export const PolicyBody = tw("div", "border-t border-line/80 bg-bg/50 px-6 py-5");
export const PolicyTierGrid = tw("ul", "grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-5");
export const PolicyTierItem = tw("li", "rounded-2xl border border-line bg-surface p-3.5");
export const PolicyTierRefund = tw("p", "font-serif text-lg font-semibold text-brand");
export const PolicyTierWindow = tw("p", "mt-1 text-xs font-semibold text-ink");
export const PolicyTierNote = tw("p", "mt-0.5 text-xs text-muted");
export const PolicyUnpaidNote = tw("p", "mt-4 text-[13px] text-muted");

export const ContactDemoNote = tw("p", "mt-4 text-[13px] text-muted");
