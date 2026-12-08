"use client";

import { Icon } from "@/components/ui/Icon";
import { GALLERY_SECTION } from "@/content/home";
import { CarouselArrow, CarouselFrame, CarouselRegion, CarouselSlide, CarouselTrack } from "./GallerySection.styles";
import type { GallerySliderProps } from "./GallerySection.types";
import { useGallerySlider } from "./useGallerySlider";

/** A looping carousel slider supporting swipe, arrows, and accessible auto-advance. */
export function GallerySlider({ photos }: GallerySliderProps) {
  const count = photos.length;
  const slides = [...photos, photos[0]];
  const { trackRef, step, handleScroll, pause, resume } = useGallerySlider(count);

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
      <CarouselTrack ref={trackRef} onScroll={handleScroll}>
        {slides.map((photo, index) => (
          <CarouselSlide key={index < count ? photo.src : "loop-copy"} aria-hidden={index >= count || undefined}>
            <CarouselFrame src={photo.src} alt={photo.alt} sizes="(min-width: 1200px) 1100px, 100vw" />
          </CarouselSlide>
        ))}
      </CarouselTrack>
      <CarouselArrow type="button" $side="left" aria-label={GALLERY_SECTION.previous} onClick={() => step(-1)}>
        <Icon name="chevronLeft" strokeWidth={2.2} />
      </CarouselArrow>
      <CarouselArrow type="button" $side="right" aria-label={GALLERY_SECTION.next} onClick={() => step(1)}>
        <Icon name="chevronRight" strokeWidth={2.2} />
      </CarouselArrow>
    </CarouselRegion>
  );
}
