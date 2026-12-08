import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const ContactGrid = tw("ul", "mt-7 grid gap-5 @xl:grid-cols-2 @5xl:grid-cols-4");
export const ContactIcon = tw(Icon, "text-brand");
export const ContactCardLabel = tw("h3", "mt-3 text-sm font-bold tracking-widest text-muted uppercase");
export const ContactCardBody = tw("div", "mt-1.5 text-[15px] leading-relaxed");
export const ContactLink = tw("a", ({ $wrap }: { $wrap?: boolean }) =>
  cn("font-semibold text-brand underline-offset-4 hover:underline", $wrap && "break-words"),
);
export const DirectionsCard = tw(Card, "mt-5 flex flex-wrap items-center justify-between gap-5");
export const DirectionsTitle = tw("h3", "font-serif text-[22px] font-semibold");
export const DirectionsList = tw("ul", "mt-2 space-y-1 text-[15px]");
export const DirectionsPlace = tw("span", "font-semibold");
export const DirectionsHow = tw("span", "text-muted");
export const DirectionsButton = tw("a", getButtonClassName({ variant: "outline", size: "lg" }));
export const ContactDemoNote = tw("p", "mt-3 text-[13px] text-muted");
