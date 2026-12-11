import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const ContactGrid = tw("ul", "mt-7 grid grid-cols-1 gap-5 @xl:grid-cols-2 @5xl:grid-cols-4");
export const ContactCardFrame = tw(
  Card,
  "liquid-glass-interactive hover:-translate-y-0.5",
);
export const ContactIconBadge = tw(
  "span",
  "inline-flex size-10 items-center justify-center rounded-full border border-white/75 bg-brand-soft/85 text-brand shadow-xs",
);
export const ContactIcon = tw(Icon, "text-brand");
export const ContactCardLabel = tw("h3", "mt-3.5 text-xs font-bold tracking-widest text-muted uppercase");
export const ContactCardBody = tw("div", "mt-1.5 text-[15px] leading-relaxed");
export const ContactLink = tw("a", ({ $wrap }: { $wrap?: boolean }) =>
  cn("font-semibold text-brand underline-offset-4 hover:underline", $wrap && "break-words"),
);

export const DirectionsCard = tw(
  Card,
  "liquid-glass-sheen mt-5 flex flex-wrap items-center justify-between gap-5",
);
export const DirectionsTitle = tw("h3", "font-serif text-[22px] font-semibold text-ink");
export const DirectionsList = tw("ul", "mt-3 space-y-2.5 text-[15px]");
export const DirectionsItem = tw("li", "flex flex-wrap items-center gap-2");
export const DirectionsTimeBadge = tw(Badge, "px-2.5 py-0.5 text-xs tabular-nums");
export const DirectionsPlace = tw("span", "font-semibold text-ink");
export const DirectionsHow = tw("span", "text-muted");
export const DirectionsButton = tw(
  "a",
  getButtonClassName({ variant: "outline", size: "lg", className: "bg-white/60 backdrop-blur-xs" }),
);

export const ContactDemoNote = tw("p", "mt-4 text-[13px] text-muted");
