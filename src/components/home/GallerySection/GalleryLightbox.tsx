"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { GALLERY_SECTION } from "@/content/home";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import type { GalleryPhoto } from "./GallerySection.types";
import {
  LightboxArrow,
  LightboxBackdrop,
  LightboxCaption,
  LightboxCloseButton,
  LightboxCounter,
  LightboxHeader,
  LightboxImage,
  LightboxPanel,
  LightboxStage,
  LightboxTitle,
} from "./GallerySection.styles";

type GalleryLightboxProps = {
  photos: readonly GalleryPhoto[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

/** Fullscreen accessible photo viewer with keyboard navigation and backdrop dismiss. */
export function GalleryLightbox({ photos, activeIndex, onSelect, onClose }: GalleryLightboxProps) {
  const count = photos.length;
  const current = photos[activeIndex] ?? photos[0];

  useEscapeKey(true, onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onSelect((activeIndex + 1) % count);
      if (event.key === "ArrowLeft") onSelect((activeIndex - 1 + count) % count);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, count, onSelect]);

  return (
    <LightboxBackdrop
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <LightboxPanel>
        <LightboxHeader>
          <div>
            <LightboxTitle>{current.caption}</LightboxTitle>
            <LightboxCounter>
              {activeIndex + 1} / {count}
            </LightboxCounter>
          </div>
          <LightboxCloseButton type="button" aria-label={GALLERY_SECTION.closeLightbox} onClick={onClose}>
            <Icon name="close" size={20} strokeWidth={2.2} />
          </LightboxCloseButton>
        </LightboxHeader>

        <LightboxStage>
          <LightboxImage src={current.src} alt={current.alt} fill sizes="100vw" priority />
          <LightboxArrow
            type="button"
            $side="left"
            aria-label={GALLERY_SECTION.previous}
            onClick={() => onSelect((activeIndex - 1 + count) % count)}
          >
            <Icon name="chevronLeft" strokeWidth={2.2} />
          </LightboxArrow>
          <LightboxArrow
            type="button"
            $side="right"
            aria-label={GALLERY_SECTION.next}
            onClick={() => onSelect((activeIndex + 1) % count)}
          >
            <Icon name="chevronRight" strokeWidth={2.2} />
          </LightboxArrow>
        </LightboxStage>

        <LightboxCaption>{current.alt}</LightboxCaption>
      </LightboxPanel>
    </LightboxBackdrop>
  );
}
