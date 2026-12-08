import { CHAT_TEXT } from "@/content/chat";
import { PhotoGridList, PhotoGridThumb } from "./MessagePhotoGrid.styles";
import type { MessagePhotoGridProps } from "./MessagePhotoGrid.types";

/** Renders room/hotel photos attached to a chat message (shared across guest chat and admin threads). */
export function MessagePhotoGrid({ images }: MessagePhotoGridProps) {
  if (images.length === 0) return null;

  return (
    <PhotoGridList $single={images.length === 1}>
      {images.map((src, index) => (
        <li key={src}>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label={CHAT_TEXT.openPhoto(index + 1)}>
            <PhotoGridThumb src={src} alt={CHAT_TEXT.photoAlt(index + 1)} sizes="180px" />
          </a>
        </li>
      ))}
    </PhotoGridList>
  );
}
