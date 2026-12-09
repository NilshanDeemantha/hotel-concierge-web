import Link from "next/link";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const HeaderBar = tw(
  "header",
  "sticky top-2.5 z-30 px-3 @xl:top-3.5 @xl:px-8 @4xl:px-10",
);
export const HeaderInner = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong relative mx-auto flex w-full max-w-[1280px] items-center justify-between gap-2 rounded-full px-4 py-2.5 @xl:gap-4 @xl:px-6",
);
export const BrandLink = tw(
  Link,
  "relative z-10 flex shrink-0 items-center gap-2 font-serif text-lg font-semibold tracking-tight whitespace-nowrap text-brand transition-opacity hover:opacity-90 @xl:gap-2.5 @xl:text-[22px]",
);
export const MainNavBar = tw(
  "nav",
  "liquid-glass-pill relative z-10 hidden items-center gap-1 rounded-full p-1 text-[14px] font-medium @3xl:flex",
);
export const MainNavLink = tw(
  Link,
  "rounded-full px-3.5 py-1.5 whitespace-nowrap text-ink/85 transition-all hover:bg-white/80 hover:text-brand hover:shadow-xs",
);
export const HeaderRightGroup = tw("div", "flex shrink-0 items-center gap-2");
export const AccountNavBar = tw("nav", "relative z-10 flex min-h-11 items-center gap-2");
export const AccountUserLabel = tw("span", "hidden max-w-40 truncate text-sm text-muted @xl:inline");
export const LoginLinkButton = tw(
  Link,
  getButtonClassName({ variant: "primary", size: "sm", className: "liquid-glass-accent whitespace-nowrap" }),
);

/* Mobile menu */
export const MobileMenuToggle = tw(
  "button",
  "liquid-glass-pill relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full text-brand transition-transform hover:scale-105 @3xl:hidden",
);
export const MobileNavDrawer = tw(
  "nav",
  "absolute inset-x-0 top-full z-40 mt-2.5 @3xl:hidden",
);
export const MobileNavSurface = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong overflow-hidden rounded-[26px] p-2",
);
export const MobileNavList = tw("ul", "relative z-10 flex flex-col gap-0.5");
export const MobileNavLink = tw(
  Link,
  "flex min-h-12 items-center justify-between rounded-2xl px-4 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-soft/85 hover:text-brand active:bg-brand-soft",
);
export const MobileNavChevron = tw("span", "text-muted/75");
