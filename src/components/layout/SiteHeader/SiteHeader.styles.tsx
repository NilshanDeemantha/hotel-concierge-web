import Link from "next/link";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const HeaderBar = tw(
  "header",
  "sticky top-0 z-30 border-b border-line/75 bg-bg/85 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/78",
);
export const HeaderInner = tw(
  "div",
  "mx-auto flex w-full max-w-[1320px] items-center justify-between gap-2 px-4 py-3 @xl:gap-4 @xl:px-8 @4xl:px-10",
);
export const BrandLink = tw(
  Link,
  "flex shrink-0 items-center gap-2 font-serif text-lg font-semibold tracking-tight whitespace-nowrap text-brand transition-opacity hover:opacity-90 @xl:gap-2.5 @xl:text-[22px]",
);
export const MainNavBar = tw(
  "nav",
  "hidden items-center gap-1 rounded-full border border-line/80 bg-surface/80 p-1 text-[14px] font-medium shadow-[0_2px_10px_rgba(30,42,40,0.04)] @3xl:flex",
);
export const MainNavLink = tw(
  Link,
  "rounded-full px-3.5 py-1.5 whitespace-nowrap text-ink/85 transition-colors hover:bg-brand-soft/80 hover:text-brand",
);
export const HeaderRightGroup = tw("div", "flex shrink-0 items-center gap-2");
export const AccountNavBar = tw("nav", "flex min-h-11 items-center gap-2");
export const AccountUserLabel = tw("span", "hidden max-w-40 truncate text-sm text-muted @xl:inline");
export const LoginLinkButton = tw(
  Link,
  getButtonClassName({ variant: "primary", size: "sm", className: "whitespace-nowrap" }),
);

/* Mobile menu */
export const MobileMenuToggle = tw(
  "button",
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-brand transition-colors hover:bg-brand-soft @3xl:hidden",
);
export const MobileNavDrawer = tw(
  "nav",
  "absolute inset-x-4 top-full mt-2 rounded-2xl border border-line bg-surface p-2.5 shadow-[0_18px_40px_rgba(30,42,40,0.18)] @3xl:hidden",
);
export const MobileNavList = tw("ul", "flex flex-col gap-1");
export const MobileNavLink = tw(
  Link,
  "flex min-h-11 items-center rounded-xl px-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-brand-soft hover:text-brand",
);
