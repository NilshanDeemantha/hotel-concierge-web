import { Photo } from "@/components/ui/Photo";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const CarouselRegion = tw("div", "relative mt-7");
export const CarouselTrack = tw(
  "ul",
  "flex snap-x snap-mandatory overflow-x-auto scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
);
export const CarouselSlide = tw("li", "relative h-64 w-full flex-none snap-center @xl:h-96 @4xl:h-[460px]");
export const CarouselFrame = tw(Photo, "relative h-full overflow-hidden rounded-[28px]");
export const CarouselArrow = tw("button", ({ $side }: { $side: "left" | "right" }) =>
  cn(
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg text-brand shadow-[0_6px_18px_rgba(30,42,40,0.2)]",
    $side === "left" ? "left-3" : "right-3",
  ),
);
