import Link from "next/link";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const HeaderBar = tw("header", "flex items-center justify-between gap-4 px-4 py-4 @xl:px-8 @4xl:px-12");
export const BrandLink = tw(Link, "flex items-center gap-2.5 font-serif text-xl font-semibold text-brand @xl:text-2xl");
export const MainNavBar = tw("nav", "hidden gap-7 text-[15px] font-medium @3xl:flex");
export const AccountNavBar = tw("nav", "flex min-h-11 items-center gap-2");
export const AccountUserLabel = tw("span", "hidden max-w-40 truncate text-sm text-muted @xl:inline");
export const LoginLinkButton = tw(Link, getButtonClassName({ variant: "primary", size: "sm" }));
