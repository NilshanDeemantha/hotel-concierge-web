import type { FilterOption } from "@/components/ui/FilterPills";
import { DINING_TEXT } from "@/content/admin/dining";
import type { BadgeVariant } from "@/styles/primitives";
import type { DiningRequestData } from "@/types/admin";
import { formatShortDateTime, formatTime } from "@/utils/format";

export type DiningKitchenStage = "waiting" | "preparing" | "upcoming" | "completed" | "cancelled";

export const DINING_STATUS_BADGE: Record<DiningKitchenStage, BadgeVariant> = {
  waiting: "brand",
  preparing: "accent",
  upcoming: "neutral",
  completed: "ok",
  cancelled: "muted",
};

export const DINING_FILTER_OPTIONS: ReadonlyArray<FilterOption> = [
  { value: "waiting", label: DINING_TEXT.statuses.waiting },
  { value: "preparing", label: DINING_TEXT.statuses.preparing },
  { value: "upcoming", label: DINING_TEXT.statuses.upcoming },
  { value: "completed", label: DINING_TEXT.statuses.completed },
  { value: "cancelled", label: DINING_TEXT.statuses.cancelled },
  { value: "all", label: DINING_TEXT.all },
];

/**
 * Resolves the kitchen stage of a dining request relative to `nowMs`:
 * - `waiting`: requested and ready to prepare now (cutoff passed or no future prepStartAt)
 * - `preparing`: kitchen has started preparing
 * - `upcoming`: requested for later, still inside the guest's change/cancellation window (`now < prepStartAt`)
 * - `completed`: finished and served (`status === "served"`)
 * - `cancelled`: cancelled before prep started
 */
export function resolveDiningStage(request: DiningRequestData, nowMs: number): DiningKitchenStage {
  if (request.status === "preparing") return "preparing";
  if (request.status === "served") return "completed";
  if (request.status === "cancelled") return "cancelled";
  if (request.prepStartAt && nowMs > 0 && nowMs < request.prepStartAt.getTime()) {
    return "upcoming";
  }
  return "waiting";
}

/** Formats a meal clock time cleanly (shows date too when the meal is on a different calendar day). */
export function formatKitchenClock(target: Date | null, nowMs: number): string {
  if (!target) return "—";
  if (nowMs > 0) {
    const nowDate = new Date(nowMs);
    const sameDay =
      target.getFullYear() === nowDate.getFullYear() &&
      target.getMonth() === nowDate.getMonth() &&
      target.getDate() === nowDate.getDate();
    if (sameDay) return formatTime(target);
  }
  return formatShortDateTime(target);
}

/** Human-friendly countdown until prep starts (e.g. "12m", "1h 20m", "< 1m"). */
export function formatCountdown(targetMs: number, nowMs: number): string {
  const diffMin = Math.ceil((targetMs - nowMs) / 60_000);
  if (diffMin <= 1) return "< 1m";
  if (diffMin < 60) return `${diffMin}m`;
  const hours = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
