import { ChatCta } from "@/components/chat/ChatCta";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";

export const ExperiencesFilterBar = tw("div", "mt-6 flex flex-wrap items-center justify-between gap-3");
export const ExperiencesCount = tw("p", "text-sm text-muted");
export const ExperiencesGrid = tw("ul", "mt-6 grid grid-cols-1 gap-5 @xl:grid-cols-2 @4xl:grid-cols-4");

export const ExperienceCardItem = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive group flex scroll-mt-24 flex-col overflow-hidden rounded-[26px] hover:-translate-y-1",
);
export const ExperiencePhoto = tw(Photo, "relative h-44 w-full overflow-hidden");
export const ExperiencePhotoScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 to-transparent",
);
export const ExperienceCategoryPill = tw(
  "span",
  "liquid-glass-pill absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase",
);
export const ExperienceTimingPill = tw(
  "span",
  "liquid-glass-dark absolute right-3 bottom-2.5 left-3 w-fit rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white",
);

export const ExperienceBody = tw("div", "flex flex-1 flex-col p-4 @xl:p-5");
export const ExperienceHeadingRow = tw("div", "flex items-center gap-2.5");
export const ExperienceIconBadge = tw(
  "span",
  "flex size-9 shrink-0 items-center justify-center rounded-full border border-white/75 bg-brand-soft/85 text-brand shadow-xs",
);
export const ExperienceIcon = tw(Icon, "text-brand");
export const ExperienceTitle = tw("h3", "font-serif text-[20px] leading-snug font-semibold text-ink");
export const ExperienceText = tw("p", "mt-2.5 text-[14px] leading-relaxed text-muted");
export const ExperienceAskLink = tw(
  ChatCta,
  "mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-brand transition-colors hover:text-brand-deep",
);
