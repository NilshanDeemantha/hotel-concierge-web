import { ChatCta } from "@/components/chat/ChatCta";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const DiningLayout = tw("div", "mt-7 grid gap-6 @4xl:grid-cols-[0.88fr_1.12fr] @4xl:items-stretch");

export const DiningMediaColumn = tw("div", "flex flex-col gap-4");
export const DiningPhotoFrame = tw(
  Photo,
  "group relative min-h-72 flex-1 overflow-hidden rounded-[26px] border border-line/70 shadow-[0_14px_38px_rgba(30,42,40,0.09)] @4xl:min-h-[420px]",
);
export const DiningPhotoScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent",
);
export const DiningPhotoBadge = tw(
  "span",
  "absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-bg/92 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand shadow-sm backdrop-blur-md",
);
export const DiningPhotoCaption = tw("div", "absolute inset-x-5 bottom-5 text-white");
export const DiningPhotoCaptionTitle = tw("p", "font-serif text-2xl font-medium leading-snug");
export const DiningPhotoCaptionSub = tw("p", "mt-1 text-sm text-brand-pale");
export const DiningMenuCta = tw(
  ChatCta,
  getButtonClassName({ variant: "primary", size: "lg", fullWidth: true }),
);

export const DiningMenuCard = tw(
  "div",
  "flex flex-col rounded-[26px] border border-line bg-surface p-5 shadow-[0_12px_34px_rgba(30,42,40,0.06)] @xl:p-7",
);
export const MealTabList = tw("div", "inline-flex flex-wrap gap-2 rounded-2xl border border-line bg-bg p-1.5");
export const MealTabButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "min-h-10 flex-1 rounded-xl px-4 text-sm font-semibold transition-all",
    $active ? "bg-brand text-white shadow-sm" : "text-muted hover:text-ink",
  ),
);

export const MealMetaRow = tw("div", "mt-5 flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-ink");
export const MealMetaPill = tw(
  "span",
  "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand",
);
export const MealMetaIcon = tw(Icon, "text-brand");
export const MealNote = tw("p", "mt-3 text-sm leading-relaxed text-muted");

export const DishList = tw("ul", "mt-5 divide-y divide-line/80 border-t border-line/80");
export const DishRow = tw("li", "py-4 first:pt-4 last:pb-1");
export const DishHeader = tw("div", "flex items-baseline justify-between gap-4");
export const DishTitleGroup = tw("div", "flex flex-wrap items-center gap-2");
export const DishName = tw("h3", "font-serif text-lg font-semibold text-ink");
export const DishCourse = tw(
  "span",
  "rounded-full border border-line bg-bg px-2 py-0.5 text-[11px] font-semibold tracking-wider text-muted uppercase",
);
export const DishPrice = tw("span", "shrink-0 font-semibold text-brand tabular-nums");
export const DishDescription = tw("p", "mt-1 text-sm leading-relaxed text-muted");
export const DishLabelRow = tw("div", "mt-2 flex flex-wrap gap-1.5");
export const DishDietBadge = tw(Badge, "px-2 py-0.5 text-[11px] capitalize");
