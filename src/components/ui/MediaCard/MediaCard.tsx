import { Photo } from "@/components/ui/Photo";
import { MediaCardItem } from "./MediaCard.styles";
import type { MediaCardProps } from "./MediaCard.types";

/** A list item with a photo on top and content below. */
export function MediaCard({ id, className, image, imageClassName, bodyClassName, children }: MediaCardProps) {
  return (
    <MediaCardItem id={id} className={className}>
      <Photo {...image} className={imageClassName} />
      <div className={bodyClassName}>{children}</div>
    </MediaCardItem>
  );
}
