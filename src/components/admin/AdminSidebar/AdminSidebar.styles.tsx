import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const SidebarRoot = tw(
  "div",
  "border-b border-line bg-surface px-4 py-3 @3xl:sticky @3xl:top-0 @3xl:flex @3xl:h-dvh @3xl:w-60 @3xl:shrink-0 @3xl:flex-col @3xl:overflow-y-auto @3xl:border-r @3xl:border-b-0 @3xl:py-6",
);
export const SidebarMenuToggle = tw("button", "grid size-11 place-items-center rounded-full border border-line @3xl:hidden");
export const SidebarBackdrop = tw("button", "fixed inset-0 z-30 bg-black/30 @3xl:hidden");
export const SidebarDrawer = tw("div", ({ $open }: { $open: boolean }) =>
  cn(
    $open
      ? "fixed inset-y-0 left-0 z-40 flex w-60 overflow-y-auto border-r border-line bg-surface px-4 py-6 shadow-xl"
      : "hidden",
    "flex-col gap-4 @3xl:static @3xl:z-auto @3xl:flex @3xl:flex-1 @3xl:border-0 @3xl:p-0 @3xl:shadow-none",
  ),
);
export const SidebarTitle = tw("p", "font-serif text-2xl font-medium text-brand @3xl:text-center");
export const SidebarNav = tw("nav", "flex flex-col gap-1");
export const SidebarNavLink = tw(Link, ({ $active }: { $active: boolean }) =>
  cn(
    "flex min-h-11 items-center rounded-full px-4 font-semibold",
    $active ? "bg-brand-soft text-brand" : "text-muted",
  ),
);
export const WaitingCountBadge = tw(Badge, "ml-auto min-w-6 text-sm");
export const SidebarFooter = tw("div", "flex min-w-0 flex-col gap-3 @3xl:mt-auto");
export const SidebarUserEmail = tw("span", "min-w-0 truncate text-sm text-muted");
