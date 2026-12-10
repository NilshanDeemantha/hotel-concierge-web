import { tw } from "@/styles/tw";

export const AdminShell = tw(
  "div",
  "relative mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col @3xl:flex-row @3xl:gap-2 @3xl:px-4 @3xl:py-4",
);
export const AdminMain = tw(
  "main",
  "@container relative z-10 flex min-w-0 flex-1 flex-col gap-5 px-3 pt-3 pb-8 @xl:px-6 @3xl:px-4 @3xl:pt-0",
);
export const AdminHeaderCard = tw(
  "header",
  "liquid-glass liquid-glass-sheen liquid-glass-border flex flex-wrap items-center justify-between gap-4 rounded-[26px] px-5 py-4 @xl:px-6 @xl:py-5",
);
export const AdminHeaderMeta = tw("div", "relative z-10 min-w-0 flex-1");
export const AdminHeaderEyebrow = tw(
  "p",
  "text-[11px] font-bold tracking-widest text-brand uppercase",
);
export const AdminHeaderTitle = tw(
  "h1",
  "mt-0.5 font-serif text-2xl leading-tight font-semibold text-ink @xl:text-3xl",
);
export const AdminHeaderSubtitle = tw("p", "mt-1 max-w-[66ch] text-sm text-muted");
export const AdminHeaderSlot = tw("div", "relative z-10 flex shrink-0 items-center gap-2 empty:hidden");
export const AdminAccessFallback = tw(
  "main",
  "mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-12",
);
