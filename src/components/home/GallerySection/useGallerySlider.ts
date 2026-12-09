import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY_SECTION } from "@/content/home";
import { normalizedSlideIndex, scrollToSlide, settleLoop, stepSlide } from "./gallery.utils";

const SETTLE_DELAY_MS = 150;

/** Encapsulates carousel scrolling, active slide tracking, loop settlement, and auto-advance pause. */
export function useGallerySlider(count: number, externallyPaused = false) {
  const trackRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (!trackRef.current) return;
      const next = stepSlide(trackRef.current, direction, count);
      setActiveIndex(next);
    },
    [count],
  );

  const goTo = useCallback(
    (index: number) => {
      const clamped = ((index % count) + count) % count;
      setActiveIndex(clamped);
      if (trackRef.current) scrollToSlide(trackRef.current, clamped);
    },
    [count],
  );

  const handleScroll = useCallback(() => {
    if (trackRef.current) {
      setActiveIndex(normalizedSlideIndex(trackRef.current, count));
    }
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      if (trackRef.current) settleLoop(trackRef.current, count);
    }, SETTLE_DELAY_MS);
  }, [count]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  useEffect(() => {
    if (externallyPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (trackRef.current && !pausedRef.current) {
        const next = stepSlide(trackRef.current, 1, count);
        setActiveIndex(next);
      }
    }, GALLERY_SECTION.autoSlideMs);
    return () => {
      clearInterval(timer);
      clearTimeout(settleTimerRef.current);
    };
  }, [count, externallyPaused]);

  return { trackRef, activeIndex, step, goTo, handleScroll, pause, resume };
}
