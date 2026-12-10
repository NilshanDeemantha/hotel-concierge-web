import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const SidebarRoot = tw(
  "aside",
  "sticky top-2.5 z-30 px-3 pt-2.5 @3xl:top-0 @3xl:h-dvh @3xl:w-68 @3xl:shrink-0 @3xl:p-0",
);

export const MobileHeaderPill = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong flex items-center justify-between gap-2 rounded-full px-3.5 py-2 @3xl:hidden",
);
export const MobileBrandGroup = tw("div", "relative z-10 flex min-w-0 items-center gap-2.5");
export const MobileSectionLabel = tw("span", "truncate font-serif text-lg font-semibold text-brand");
export const MobileActionsGroup = tw("div", "relative z-10 flex shrink-0 items-center gap-2");

export const SidebarMenuToggle = tw(
  "button",
  "liquid-glass-pill flex size-10 shrink-0 items-center justify-center rounded-full text-brand transition-transform hover:scale-105",
);
export const SidebarBackdrop = tw(
  "button",
  "fixed inset-0 z-40 bg-ink/45 backdrop-blur-xs @3xl:hidden",
);

export const SidebarDrawer = tw("div", ({ $open }: { $open: boolean }) =>
  cn(
    $open ? "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw]" : "hidden",
    "@3xl:static @3xl:z-auto @3xl:block @3xl:h-full @3xl:w-full",
  ),
);
export const SidebarDrawerSurface = tw(
  "div",
  "liquid-glass-strong liquid-glass-sheen liquid-glass-border-strong flex h-full w-full flex-col gap-5 overflow-y-auto rounded-r-[30px] px-4 py-5 @3xl:rounded-none @3xl:rounded-r-[28px] @3xl:p-4",
);

export const SidebarHeader = tw("div", "relative z-10 flex items-center justify-between gap-2 px-1.5 pt-1");
export const SidebarBrandBlock = tw("div", "flex min-w-0 items-center gap-2.5");
export const SidebarTitle = tw("p", "truncate font-serif text-lg leading-tight font-semibold text-brand");
export const SidebarSubtitle = tw(
  "p",
  "text-[10px] font-bold tracking-widest text-muted uppercase",
);
export const SidebarCloseButton = tw(
  "button",
  "liquid-glass-pill flex size-9 shrink-0 items-center justify-center rounded-full text-ink transition-transform hover:scale-105 @3xl:hidden",
);

export const SidebarNav = tw("nav", "relative z-10 flex flex-col gap-1.5");
export const SidebarNavLink = tw(Link, ({ $active }: { $active: boolean }) =>
  cn(
    "flex min-h-11 items-center gap-3 rounded-2xl px-3.5 text-sm font-semibold transition-all",
    $active
      ? "liquid-glass-accent text-white"
      : "text-ink/80 hover:bg-white/70 hover:text-brand",
  ),
);
export const SidebarNavIcon = tw("span", ({ $active }: { $active: boolean }) =>
  cn("flex shrink-0 items-center justify-center", $active ? "text-white" : "text-brand"),
);
export const WaitingCountBadge = tw(Badge, "ml-auto min-w-6 px-2 py-0.5 text-xs font-bold tabular-nums");

export const SidebarFooter = tw(
  "div",
  "relative z-10 mt-auto flex min-w-0 flex-col gap-2.5 border-t border-brand/12 pt-4",
);
export const LiveSiteLink = tw(
  Link,
  "flex min-h-10 items-center justify-between gap-2 rounded-2xl border border-brand/12 bg-white/65 px-3.5 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft/80",
);
export const SidebarAccountCard = tw(
  "div",
  "flex min-w-0 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/60 px-3 py-2.5",
);
export const SidebarAvatar = tw(
  "span",
  "grid size-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white uppercase",
);
export const SidebarUserEmail = tw("span", "min-w-0 truncate text-xs font-medium text-muted");
export const SignOutButton = tw(
  "button",
  getButtonClassName({
    variant: "outline",
    size: "sm",
    fullWidth: true,
    className: "min-h-10 bg-white/65 text-xs backdrop-blur-xs",
  }),
);
