import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const GalleryWrapper = tw("div", "flex flex-col gap-2");
export const GalleryHeroPhoto = tw(
  Photo,
  "relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/80 bg-brand-soft/40 shadow-xs",
);
export const GalleryThumbList = tw(
  "ul",
  "flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
);
export const GalleryThumbItem = tw("li", "shrink-0");
export const GalleryThumbButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "relative block h-10 w-13 overflow-hidden rounded-lg border transition-all",
    $active ? "border-brand ring-2 ring-brand/60" : "border-white/75 opacity-70 hover:opacity-100",
  ),
);
export const GalleryThumbPhoto = tw(Photo, "absolute inset-0");
