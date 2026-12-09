import Image from "next/image";
import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const CarouselRegion = tw("div", "relative mt-7");
export const CarouselViewport = tw(
  "div",
  "relative overflow-hidden rounded-[30px] border border-white/75 shadow-[0_22px_54px_-14px_rgba(18,38,36,0.18)] ring-1 ring-white/50",
);
export const CarouselTrack = tw(
  "ul",
  "flex snap-x snap-mandatory overflow-x-auto scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
);
export const CarouselSlide = tw("li", "relative h-72 w-full flex-none snap-center @xl:h-[420px] @4xl:h-[500px]");
export const CarouselFrame = tw(Photo, "relative h-full overflow-hidden");
export const CarouselScrim = tw(
  "div",
  "pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent",
);
export const CarouselMetaBar = tw(
  "div",
  "pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 @xl:inset-x-6 @xl:bottom-5",
);
export const CarouselCaption = tw(
  "div",
  "liquid-glass-dark rounded-full px-4 py-1.5 text-sm font-medium text-white",
);
export const CarouselCounter = tw(
  "span",
  "liquid-glass-dark rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white tabular-nums",
);
export const CarouselExpandButton = tw(
  "button",
  "liquid-glass-pill absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full text-brand transition-transform hover:scale-105",
);
export const CarouselArrow = tw("button", ({ $side }: { $side: "left" | "right" }) =>
  cn(
    "liquid-glass-pill absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-brand transition-transform hover:scale-105",
    $side === "left" ? "left-3 @xl:left-4" : "right-3 @xl:right-4",
  ),
);

/* Thumbnail rail */
export const ThumbRail = tw(
  "div",
  "liquid-glass mt-4 flex gap-2.5 overflow-x-auto rounded-[22px] p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @xl:grid @xl:grid-cols-7 @xl:overflow-visible",
);
export const ThumbButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "group relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border transition-all @xl:h-20 @xl:w-auto",
    $active
      ? "border-brand ring-2 ring-brand ring-offset-2 ring-offset-white/60"
      : "border-white/70 opacity-80 hover:opacity-100",
  ),
);
export const ThumbImage = tw(Image, "object-cover transition-transform duration-300 group-hover:scale-105");

/* Fullscreen lightbox */
export const LightboxBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-center justify-center bg-ink/82 p-4 backdrop-blur-xl @xl:p-8",
);
export const LightboxPanel = tw("div", "relative flex w-full max-w-5xl flex-col items-center gap-4");
export const LightboxHeader = tw("div", "flex w-full items-center justify-between gap-4 text-white");
export const LightboxTitle = tw("p", "font-serif text-xl font-medium");
export const LightboxCounter = tw("span", "text-sm font-medium text-brand-pale tabular-nums");
export const LightboxCloseButton = tw(
  "button",
  "liquid-glass-dark flex size-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105",
);
export const LightboxStage = tw(
  "div",
  "relative h-[62vh] w-full overflow-hidden rounded-[28px] border border-white/25 bg-ink shadow-2xl @xl:h-[72vh]",
);
export const LightboxImage = tw(Image, "object-contain");
export const LightboxCaption = tw("p", "text-center text-sm text-brand-pale");
export const LightboxArrow = tw("button", ({ $side }: { $side: "left" | "right" }) =>
  cn(
    "liquid-glass-dark absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform hover:scale-105",
    $side === "left" ? "left-3 @xl:left-4" : "right-3 @xl:right-4",
  ),
);
