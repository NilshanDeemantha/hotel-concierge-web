import { Badge } from "@/components/ui/Badge";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const PaymentsStack = tw("div", "flex flex-col gap-5");
export const PaymentsGrid = tw("ul", "grid grid-cols-1 gap-4 @3xl:grid-cols-2 @6xl:grid-cols-3");

export const PaymentCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border liquid-glass-interactive flex flex-col gap-3.5 rounded-[26px] p-5 hover:-translate-y-0.5",
);
export const PaymentHeaderRow = tw("div", "relative z-10 flex items-start justify-between gap-3");
export const PaymentIdentity = tw("div", "flex min-w-0 items-center gap-3");
export const PaymentAvatar = tw(
  "span",
  "grid size-10 shrink-0 place-items-center rounded-2xl border border-white/80 bg-brand-soft/90 font-serif text-base font-semibold text-brand uppercase shadow-xs",
);
export const PaymentReference = tw("p", "font-serif text-lg leading-tight font-semibold text-ink tabular-nums");
export const PaymentGuestMeta = tw("p", "mt-0.5 truncate text-xs font-medium text-muted");
export const PaymentStatusBadge = tw(Badge, "shrink-0 whitespace-nowrap");

export const PaymentContextBox = tw(
  "div",
  "relative z-10 flex flex-col gap-2 rounded-2xl border border-brand/10 bg-white/65 p-3.5 backdrop-blur-xs",
);
export const PaymentRoomRow = tw("div", "flex flex-wrap items-center justify-between gap-2");
export const PaymentRoomTitle = tw("p", "inline-flex items-center gap-1.5 text-sm font-semibold text-ink");
export const PaymentMetaLine = tw(
  "p",
  "inline-flex items-center gap-1.5 text-xs font-medium text-muted tabular-nums",
);
export const PaymentStripeLine = tw(
  "p",
  "flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted/90",
);
export const PaymentStripeCode = tw(
  "code",
  "rounded-md border border-brand/12 bg-white/80 px-1.5 py-0.5 font-mono text-[10px] text-ink/80",
);

export const PaymentFooter = tw(
  "div",
  "relative z-10 mt-auto flex flex-col gap-2.5 border-t border-brand/10 pt-3",
);
export const PaymentAmountRow = tw("div", "flex items-baseline justify-between gap-2");
export const PaymentAmountLabel = tw("span", "text-xs font-semibold tracking-wider text-muted uppercase");
export const PaymentAmountValue = tw("p", ({ $tone }: { $tone?: "brand" | "ok" | "muted" | "danger" }) =>
  cn(
    "text-xl font-bold tabular-nums",
    $tone === "ok"
      ? "text-ok"
      : $tone === "danger"
        ? "text-danger-ink"
        : $tone === "muted"
          ? "text-muted"
          : "text-brand-deep",
  ),
);

export const PaymentRefundBreakdown = tw(
  "dl",
  "grid grid-cols-3 gap-2 rounded-2xl border border-brand/10 bg-white/65 px-3 py-2.5 text-center",
);
export const PaymentBreakdownItem = tw("div", "flex flex-col gap-0.5");
export const PaymentBreakdownLabel = tw("dt", "text-[10px] font-bold tracking-wider text-muted uppercase");
export const PaymentBreakdownValue = tw("dd", ({ $tone }: { $tone?: "default" | "danger" | "ok" }) =>
  cn(
    "text-xs font-bold tabular-nums",
    $tone === "danger" ? "text-danger-ink" : $tone === "ok" ? "text-brand-deep" : "text-ink",
  ),
);

export const PaymentNotice = tw("p", ({ $danger }: { $danger?: boolean }) =>
  cn(
    "rounded-xl border px-3 py-2 text-xs font-medium",
    $danger
      ? "border-danger/25 bg-danger-soft/85 text-danger-ink"
      : "border-brand/10 bg-white/60 text-ink/80",
  ),
);
export const PaymentTimestamp = tw("p", "text-[11px] font-medium text-muted tabular-nums");
