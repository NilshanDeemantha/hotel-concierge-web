import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";

export const PhotoGridList = tw("ul", ({ $single }: { $single: boolean }) =>
  $single ? "grid grid-cols-1 gap-1.5" : "grid grid-cols-2 gap-1.5",
);
export const PhotoGridThumb = tw(Photo, "relative aspect-[4/3] overflow-hidden rounded-lg");
