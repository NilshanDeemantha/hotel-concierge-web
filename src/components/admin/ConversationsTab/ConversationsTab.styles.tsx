import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const ConversationsStack = tw("div", "flex flex-col gap-4");

export const SplitShell = tw(
  "div",
  "liquid-glass-strong liquid-glass-border-strong grid h-[calc(100dvh-12.5rem)] min-h-[520px] grid-cols-1 overflow-hidden rounded-[28px] @3xl:h-[calc(100dvh-11.5rem)] @4xl:grid-cols-[360px_minmax(0,1fr)]",
);

export const ListColumn = tw("div", ({ $hiddenOnMobile }: { $hiddenOnMobile: boolean }) =>
  cn(
    "relative z-10 min-h-0 flex-col border-brand/12 bg-white/35 @4xl:flex @4xl:border-r",
    $hiddenOnMobile ? "hidden" : "flex",
  ),
);
export const ListToolbar = tw("div", "flex flex-col border-b border-brand/10");
export const ListSearchWrap = tw("div", "px-3.5 pt-3.5 pb-2.5");
export const ListTabBar = tw(
  "div",
  "flex items-center gap-0.5 overflow-x-auto px-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
);
export const ListTabButton = tw("button", ({ $active }: { $active: boolean }) =>
  cn(
    "inline-flex flex-1 cursor-pointer items-center justify-center gap-1 border-b-2 px-2 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors",
    $active
      ? "border-brand text-brand"
      : "border-transparent text-muted hover:border-brand/25 hover:text-ink",
  ),
);
export const ListTabCount = tw(
  "span",
  ({ $active, $alert }: { $active: boolean; $alert?: boolean }) =>
    cn(
      "rounded-full px-1.5 py-0.5 text-[10px] leading-none font-bold tabular-nums",
      $alert
        ? "bg-danger-solid text-white"
        : $active
          ? "bg-brand-soft text-brand"
          : "bg-brand/8 text-muted",
    ),
);
export const ConversationListRoot = tw("ul", "flex flex-1 flex-col gap-1.5 overflow-y-auto p-2.5");
export const ListEmptyNote = tw("p", "px-3 py-8 text-center text-sm text-muted");

export const ListItemButton = tw("button", ({ $selected }: { $selected: boolean }) =>
  cn(
    "flex w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left transition-all",
    $selected
      ? "border-brand/25 bg-brand-soft/85 shadow-xs"
      : "border-transparent bg-white/45 hover:border-white/90 hover:bg-white/80",
  ),
);
export const ListItemAvatarWrap = tw("span", "relative shrink-0");
export const ListItemAvatar = tw(
  "span",
  "grid size-11 place-items-center rounded-full bg-brand font-serif text-base font-semibold text-white uppercase shadow-xs",
);
export const ListItemAlertDot = tw(
  "span",
  "absolute -top-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-danger-solid",
);
export const ListItemMeta = tw("span", "min-w-0 flex-1");
export const ListItemTopRow = tw("span", "flex flex-wrap items-center gap-x-2 gap-y-1");
export const ListItemName = tw("span", "min-w-0 grow truncate text-sm font-semibold text-ink");
export const ListItemSubtext = tw("span", "mt-0.5 block truncate text-xs text-muted tabular-nums");
export const ListItemReason = tw(
  "span",
  "mt-1.5 block truncate rounded-lg bg-danger-soft px-2 py-0.5 text-xs font-semibold text-danger-ink",
);
export const NeedsReplyBadge = tw(Badge, "shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase");
export const ArchivedBadge = tw(Badge, "shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase");
export const WhatsAppBadge = tw(Badge, "shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase");

export const ThreadSection = tw("section", ({ $visible }: { $visible: boolean }) =>
  cn("relative z-10 min-h-0 flex-col bg-white/20 @4xl:flex", $visible ? "flex" : "hidden"),
);
export const EmptyThreadShell = tw(
  "div",
  "m-auto flex max-w-sm flex-col items-center gap-3 px-6 py-10 text-center",
);
export const EmptyThreadIcon = tw(
  "span",
  "flex size-14 items-center justify-center rounded-3xl border border-white/85 bg-brand-soft/85 text-brand shadow-xs",
);
export const EmptyThreadText = tw("p", "text-sm leading-relaxed text-muted");

export const ThreadHeader = tw(
  "header",
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-brand/12 bg-white/60 px-4 py-3 backdrop-blur-sm",
);
export const ThreadHeaderLeft = tw("div", "flex min-w-0 grow items-center gap-2.5");
export const ThreadHeaderActions = tw("div", "flex shrink-0 items-center gap-2");
export const ArchiveActionButton = tw("button", ({ $archived }: { $archived: boolean }) =>
  cn(
    "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-55",
    $archived
      ? "border-brand/30 bg-brand-soft/85 text-brand hover:bg-brand-soft"
      : "border-brand/15 bg-white/80 text-ink/85 hover:border-brand/35 hover:bg-white hover:text-brand",
  ),
);
export const ArchivedBannerRoot = tw(
  "div",
  "flex flex-wrap items-center gap-2.5 border-b border-brand/12 bg-brand-soft/45 px-4 py-2.5 text-xs font-medium text-muted",
);
export const ThreadBackButton = tw(
  "button",
  "liquid-glass-pill flex size-9 shrink-0 items-center justify-center rounded-full text-brand @4xl:hidden",
);
export const ThreadGuestAvatar = tw(
  "span",
  "grid size-9 shrink-0 place-items-center rounded-full bg-brand font-serif text-sm font-semibold text-white uppercase",
);
export const ThreadGuestName = tw("p", "truncate font-serif text-lg leading-tight font-semibold text-ink");
export const ThreadGuestSub = tw("p", "text-xs whitespace-nowrap text-muted tabular-nums");

export const EscalationBannerRoot = tw(
  "div",
  "flex flex-wrap items-center gap-3 border-b border-danger-border bg-danger-surface/95 px-4 py-3 text-sm text-danger-dark",
);
export const EscalationIconBox = tw(
  "span",
  "flex size-9 shrink-0 items-center justify-center rounded-xl bg-danger/12 text-danger-ink",
);
export const EscalationText = tw("p", "min-w-48 flex-1");
export const EscalationReason = tw("span", "font-semibold");
export const EscalationHint = tw("span", "mt-0.5 hidden text-xs text-danger-ink @xl:block");
export const HandBackButton = tw(Button, "min-h-9 shrink-0 px-3.5 text-xs");

export const ThreadMessages = tw("div", "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-5");

export const BubbleWrapper = tw("div", ({ $fromGuest }: { $fromGuest: boolean }) =>
  cn("flex max-w-[82%] flex-col gap-1 @xl:max-w-[74%]", $fromGuest ? "self-start" : "self-end"),
);
export const BubbleCaption = tw("span", ({ $fromGuest }: { $fromGuest: boolean }) =>
  cn(
    "inline-flex items-center gap-1 px-1 text-[11px] font-medium text-muted tabular-nums",
    $fromGuest ? "self-start" : "self-end",
  ),
);

const BUBBLE_TONES = {
  guest: "border border-brand/12 bg-white/90 text-ink shadow-xs rounded-tl-md",
  staff: "liquid-glass-accent text-white rounded-tr-md",
  assistant: "border border-brand/15 bg-brand-soft/90 text-ink shadow-xs rounded-tr-md",
} as const;

export const ThreadBubble = tw("div", ({ $tone }: { $tone: keyof typeof BUBBLE_TONES }) =>
  cn("flex flex-col gap-2 whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed", BUBBLE_TONES[$tone]),
);

export const StaffComposerForm = tw("form", "border-t border-brand/12 bg-white/65 p-3 backdrop-blur-sm");
export const StaffComposerRow = tw("div", "flex items-center gap-2");
export const StaffComposerInput = tw(
  "input",
  "h-11 min-w-0 flex-1 rounded-full border border-brand/18 bg-white/90 px-4 text-sm text-ink placeholder:text-muted/80 focus:border-brand focus:bg-white focus:outline-none",
);
export const StaffComposerSubmit = tw(
  "button",
  getButtonClassName({
    variant: "primary",
    size: "sm",
    className: "liquid-glass-accent min-h-11 shrink-0 px-5 text-sm",
  }),
);
