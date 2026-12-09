// The slider shows the photos plus a copy of the first one at the end. Sliding onto the copy
// looks identical to the first photo, so the jump back to the start is invisible: a loop.
export const slideIndex = (el: HTMLElement) => (el.clientWidth ? Math.round(el.scrollLeft / el.clientWidth) : 0);

export const normalizedSlideIndex = (el: HTMLElement, count: number) => {
  const index = slideIndex(el);
  return ((index % count) + count) % count;
};

export const jumpTo = (el: HTMLElement, index: number) =>
  el.scrollTo({ left: index * el.clientWidth, behavior: "instant" });

export const scrollToSlide = (el: HTMLElement, index: number) =>
  el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });

/** Moves one photo forward (1) or back (-1), wrapping round at both ends. */
export function stepSlide(el: HTMLElement, direction: 1 | -1, count: number): number {
  let index = slideIndex(el);
  if (index >= count) {
    jumpTo(el, 0); // already on the copy: continue from the real first photo
    index = 0;
  }
  if (direction === -1 && index === 0) {
    jumpTo(el, count); // from the copy, glide back to the last
    index = count;
  }
  el.scrollBy({ left: direction * el.clientWidth });
  return ((index + direction) % count + count) % count;
}

/** After a slide settles on the copy, quietly move to the real first photo. */
export function settleLoop(el: HTMLElement, count: number) {
  if (slideIndex(el) >= count) jumpTo(el, 0);
}
