import { ChatCta } from "@/components/chat/ChatCta";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";

export const ExperiencesFilterBar = tw("div", "mt-6 flex flex-wrap items-center justify-between gap-3");
export const ExperiencesCount = tw("p", "text-sm text-muted");
export const ExperiencesGrid = tw("ul", "mt-6 grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-4");

export const ExperienceCardItem = tw(
  "li",
  "group flex scroll-mt-24 flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-tint hover:shadow-[0_16px_36px_rgba(30,42,40,0.09)]",
);
export const ExperiencePhoto = tw(Photo, "relative h-44 w-full overflow-hidden");
export const ExperiencePhotoScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 to-transparent",
);
export const ExperienceCategoryPill = tw(
  "span",
  "absolute top-3 left-3 rounded-full bg-bg/92 px-2.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase shadow-xs backdrop-blur-md",
);
export const ExperienceTimingPill = tw(
  "span",
  "absolute right-3 bottom-2.5 left-3 w-fit rounded-full border border-white/25 bg-ink/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md",
);

export const ExperienceBody = tw("div", "flex flex-1 flex-col p-4 @xl:p-5");
export const ExperienceHeadingRow = tw("div", "flex items-center gap-2.5");
export const ExperienceIconBadge = tw(
  "span",
  "flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand",
);
export const ExperienceIcon = tw(Icon, "text-brand");
export const ExperienceTitle = tw("h3", "font-serif text-[20px] leading-snug font-semibold text-ink");
export const ExperienceText = tw("p", "mt-2.5 text-[14px] leading-relaxed text-muted");
export const ExperienceAskLink = tw(
  ChatCta,
  "mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-brand transition-colors hover:text-brand-deep",
);
