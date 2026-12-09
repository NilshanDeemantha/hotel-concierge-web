"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { GALLERY_SECTION } from "@/content/home";
import { GalleryLightbox } from "./GalleryLightbox";
import {
  CarouselArrow,
  CarouselCaption,
  CarouselCounter,
  CarouselExpandButton,
  CarouselFrame,
  CarouselMetaBar,
  CarouselRegion,
  CarouselScrim,
  CarouselSlide,
  CarouselTrack,
  CarouselViewport,
  ThumbButton,
  ThumbImage,
  ThumbRail,
} from "./GallerySection.styles";
import type { GallerySliderProps } from "./GallerySection.types";
import { useGallerySlider } from "./useGallerySlider";

/** A looping gallery carousel with editorial captions, thumbnail selector, and fullscreen lightbox. */
export function GallerySlider({ photos }: GallerySliderProps) {
  const count = photos.length;
  const slides = [...photos, photos[0]];
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { trackRef, activeIndex, step, goTo, handleScroll, pause, resume } = useGallerySlider(count, lightboxOpen);
  const activePhoto = photos[activeIndex] ?? photos[0];

  return (
    <CarouselRegion
      role="region"
      aria-roledescription="carousel"
      aria-label={GALLERY_SECTION.regionLabel}
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <CarouselViewport>
        <CarouselTrack ref={trackRef} onScroll={handleScroll}>
          {slides.map((photo, index) => (
            <CarouselSlide key={index < count ? photo.src : "loop-copy"} aria-hidden={index >= count || undefined}>
              <CarouselFrame src={photo.src} alt={photo.alt} sizes="(min-width: 1200px) 1100px, 100vw">
                <CarouselScrim aria-hidden="true" />
              </CarouselFrame>
            </CarouselSlide>
          ))}
        </CarouselTrack>

        <CarouselExpandButton
          type="button"
          aria-label={GALLERY_SECTION.expand}
          onClick={() => setLightboxOpen(true)}
        >
          <Icon name="expand" size={18} strokeWidth={2} />
        </CarouselExpandButton>

        <CarouselMetaBar>
          <CarouselCaption>{activePhoto.caption}</CarouselCaption>
          <CarouselCounter>
            {activeIndex + 1} / {count}
          </CarouselCounter>
        </CarouselMetaBar>

        <CarouselArrow type="button" $side="left" aria-label={GALLERY_SECTION.previous} onClick={() => step(-1)}>
          <Icon name="chevronLeft" strokeWidth={2.2} />
        </CarouselArrow>
        <CarouselArrow type="button" $side="right" aria-label={GALLERY_SECTION.next} onClick={() => step(1)}>
          <Icon name="chevronRight" strokeWidth={2.2} />
        </CarouselArrow>
      </CarouselViewport>

      <ThumbRail role="tablist" aria-label="Choose a hotel photo">
        {photos.map((photo, index) => {
          const active = index === activeIndex;
          return (
            <ThumbButton
              key={photo.src}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={photo.caption}
              $active={active}
              onClick={() => goTo(index)}
            >
              <ThumbImage src={photo.src} alt="" fill sizes="160px" />
            </ThumbButton>
          );
        })}
      </ThumbRail>

      {lightboxOpen ? (
        <GalleryLightbox
          photos={photos}
          activeIndex={activeIndex}
          onSelect={(index) => goTo(index)}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </CarouselRegion>
  );
}
