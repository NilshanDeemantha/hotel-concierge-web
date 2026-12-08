"use client";

import { useState } from "react";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import {
  GalleryHeroPhoto,
  GalleryThumbButton,
  GalleryThumbItem,
  GalleryThumbList,
  GalleryThumbPhoto,
  GalleryWrapper,
} from "./RoomGallery.styles";
import type { RoomGalleryProps } from "./RoomGallery.types";

/** Main room photo paired with an interactive thumbnail strip underneath. */
export function RoomGallery({ photos }: RoomGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  if (photos.length === 0) return null;

  const currentIndex = Math.min(selectedIndex, photos.length - 1);

  return (
    <GalleryWrapper>
      <GalleryHeroPhoto
        src={photos[currentIndex]}
        alt={ROOMS_TEXT.photoAlt(currentIndex + 1)}
        sizes="(min-width: 768px) 400px, 100vw"
      />
      {photos.length > 1 ? (
        <GalleryThumbList aria-label={ROOMS_TEXT.photosLabel}>
          {photos.map((url, index) => {
            const isCurrent = index === currentIndex;
            return (
              <GalleryThumbItem key={url}>
                <GalleryThumbButton
                  type="button"
                  aria-label={ROOMS_TEXT.showPhoto(index + 1)}
                  aria-current={isCurrent}
                  $active={isCurrent}
                  onClick={() => setSelectedIndex(index)}
                >
                  <GalleryThumbPhoto src={url} alt="" sizes="36px" />
                </GalleryThumbButton>
              </GalleryThumbItem>
            );
          })}
        </GalleryThumbList>
      ) : null}
    </GalleryWrapper>
  );
}
