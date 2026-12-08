import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { tw } from "@/styles/tw";

export const ExperiencesGrid = tw("ul", "mt-7 grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-4");
export const ExperienceCardFrame = tw(Card, "scroll-mt-6");
export const ExperienceIcon = tw(Icon, "text-brand");
export const ExperienceTitle = tw("h3", "mt-3.5 font-serif text-[22px] font-semibold");
export const ExperienceText = tw("p", "mt-1.5 text-[15px] text-muted");
