import { useCallback, useEffect, useRef } from "react";
import { GALLERY_SECTION } from "@/content/home";
import { settleLoop, stepSlide } from "./gallery.utils";

const SETTLE_DELAY_MS = 150;

/** Encapsulates carousel scrolling, loop settlement, reduced-motion, and hover/focus auto-slide pause. */
export function useGallerySlider(count: number) {
  const trackRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (trackRef.current) stepSlide(trackRef.current, direction, count);
    },
    [count],
  );

  const handleScroll = useCallback(() => {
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (trackRef.current && !pausedRef.current) stepSlide(trackRef.current, 1, count);
    }, GALLERY_SECTION.autoSlideMs);
    return () => {
      clearInterval(timer);
      clearTimeout(settleTimerRef.current);
    };
  }, [count]);

  return { trackRef, step, handleScroll, pause, resume };
}
