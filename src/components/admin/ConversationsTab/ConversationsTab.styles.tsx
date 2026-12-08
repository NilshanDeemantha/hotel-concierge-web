import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const SplitShell = tw(
  "div",
  "grid h-[calc(100dvh-11rem)] overflow-hidden rounded-2xl border border-line bg-surface md:h-[calc(100dvh-6.5rem)] @4xl:grid-cols-[320px_1fr]",
);

export const ConversationListRoot = tw("ul", ({ $hiddenOnMobile }: { $hiddenOnMobile: boolean }) =>
  cn("overflow-y-auto border-line @4xl:block @4xl:border-r", $hiddenOnMobile ? "hidden" : "block"),
);

export const ListItemButton = tw("button", ({ $selected }: { $selected: boolean }) =>
  cn("flex w-full items-center gap-3 px-4 py-3 text-left", $selected ? "bg-brand-soft" : "hover:bg-bg"),
);
export const ListItemAvatar = tw(
  "span",
  "grid size-12 shrink-0 place-items-center rounded-full bg-brand font-semibold text-white",
);
export const ListItemMeta = tw("span", "min-w-0 flex-1");
export const ListItemName = tw("span", "block truncate font-semibold");
export const ListItemSubtext = tw("span", "block truncate text-sm text-muted");
export const ListItemReason = tw("span", "block truncate text-sm font-semibold text-danger-ink");
export const NeedsReplyBadge = tw(Badge, "shrink-0");

export const ThreadSection = tw("section", ({ $visible }: { $visible: boolean }) =>
  cn("min-h-0 flex-col @4xl:flex", $visible ? "flex" : "hidden"),
);
export const ChooseThreadNotice = tw(StatusNotice, "m-auto mt-8");
export const ThreadHeader = tw("header", "flex items-center gap-2 border-b border-line px-4 py-3 font-semibold");
export const ThreadBackButton = tw("button", "text-xl @4xl:hidden");

export const EscalationBannerRoot = tw(
  "div",
  "flex flex-wrap items-center gap-3 border-b border-danger-border bg-danger-surface px-4 py-3 text-sm text-danger-dark",
);
export const EscalationText = tw("p", "min-w-0 flex-1");
export const EscalationReason = tw("span", "font-semibold");
export const EscalationHint = tw("span", "block");
export const HandBackButton = tw(Button, "min-h-0 py-1.5");

export const ThreadMessages = tw("div", "flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto p-4");

export const BubbleWrapper = tw("div", ({ $fromGuest }: { $fromGuest: boolean }) =>
  cn("flex max-w-[75%] flex-col gap-1.5", $fromGuest ? "self-start" : "self-end"),
);

const BUBBLE_TONES = {
  guest: "bg-line",
  staff: "bg-brand text-white",
  assistant: "bg-brand-soft",
} as const;

export const ThreadBubble = tw("div", ({ $tone }: { $tone: keyof typeof BUBBLE_TONES }) =>
  cn("flex flex-col gap-2 whitespace-pre-wrap break-words rounded-2xl px-3 py-2", BUBBLE_TONES[$tone]),
);

export const StaffComposerForm = tw("form", "border-t border-line p-3");
export const StaffComposerRow = tw("div", "flex gap-2");
export const StaffComposerInput = tw("input", "min-w-0 flex-1 rounded-full border border-line bg-bg px-4 py-2");
export const StaffComposerSubmit = tw("button", "rounded-full bg-brand px-5 font-semibold text-white disabled:opacity-50");
