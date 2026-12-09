import Image from "next/image";
import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const CarouselRegion = tw("div", "relative mt-7");
export const CarouselViewport = tw("div", "relative overflow-hidden rounded-[28px] border border-line/70 shadow-[0_14px_38px_rgba(30,42,40,0.1)]");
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
  "rounded-full border border-white/25 bg-ink/55 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md",
);
export const CarouselCounter = tw(
  "span",
  "rounded-full border border-white/25 bg-ink/55 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white tabular-nums backdrop-blur-md",
);
export const CarouselExpandButton = tw(
  "button",
  "absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full border border-white/30 bg-bg/90 text-brand shadow-md backdrop-blur-md transition-transform hover:scale-105 hover:bg-bg",
);
export const CarouselArrow = tw("button", ({ $side }: { $side: "left" | "right" }) =>
  cn(
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg/92 text-brand shadow-[0_6px_18px_rgba(30,42,40,0.22)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-bg",
    $side === "left" ? "left-3 @xl:left-4" : "right-3 @xl:right-4",
  ),
);

/* Thumbnail rail */
export const ThumbRail = tw(
  "div",
  "mt-3.5 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @xl:grid @xl:grid-cols-7 @xl:overflow-visible @xl:pb-0",
);
export const ThumbButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "group relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border transition-all @xl:h-20 @xl:w-auto",
    $active
      ? "border-brand ring-2 ring-brand ring-offset-2 ring-offset-bg"
      : "border-line/80 opacity-75 hover:opacity-100",
  ),
);
export const ThumbImage = tw(Image, "object-cover transition-transform duration-300 group-hover:scale-105");

/* Fullscreen lightbox */
export const LightboxBackdrop = tw(
  "div",
  "fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm @xl:p-8",
);
export const LightboxPanel = tw("div", "relative flex w-full max-w-5xl flex-col items-center gap-4");
export const LightboxHeader = tw("div", "flex w-full items-center justify-between gap-4 text-white");
export const LightboxTitle = tw("p", "font-serif text-xl font-medium");
export const LightboxCounter = tw("span", "text-sm font-medium text-brand-pale tabular-nums");
export const LightboxCloseButton = tw(
  "button",
  "flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20",
);
export const LightboxStage = tw("div", "relative h-[62vh] w-full overflow-hidden rounded-[24px] bg-ink @xl:h-[72vh]");
export const LightboxImage = tw(Image, "object-contain");
export const LightboxCaption = tw("p", "text-center text-sm text-brand-pale");
export const LightboxArrow = tw("button", ({ $side }: { $side: "left" | "right" }) =>
  cn(
    "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink/60 text-white backdrop-blur-md transition-colors hover:bg-ink/85",
    $side === "left" ? "left-3 @xl:left-4" : "right-3 @xl:right-4",
  ),
);
