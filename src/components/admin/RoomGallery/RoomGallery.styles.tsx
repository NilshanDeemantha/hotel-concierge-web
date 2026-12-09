import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const GalleryWrapper = tw("div", "flex flex-col gap-1.5");
export const GalleryHeroPhoto = tw(Photo, "relative aspect-[16/9] overflow-hidden rounded-lg bg-line");
export const GalleryThumbList = tw("ul", "flex gap-1 overflow-x-auto pb-1");
export const GalleryThumbItem = tw("li", "shrink-0");
export const GalleryThumbButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "relative block size-9 overflow-hidden rounded-md ring-2",
    $active ? "ring-brand" : "opacity-70 ring-transparent hover:opacity-100",
  ),
);
export const GalleryThumbPhoto = tw(Photo, "absolute inset-0");
