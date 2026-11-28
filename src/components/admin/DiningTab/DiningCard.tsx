import { ADMIN_TEXT, DINING_TEXT } from "@/content/admin";
import type { DiningRequestData } from "@/models/DiningRequest";

const STATUS_STYLE: Record<string, string> = {
  requested: "bg-brand-soft text-brand",
  served: "bg-line text-ink",
  cancelled: "bg-line text-muted",
};
const when = (d: Date | null) => (d ? d.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ADMIN_TEXT.noDate);

/** One dining request: when it was placed, where the food goes, who it is for, each dish with its special request, the total. */
export function DiningCard({ request: r }: { request: DiningRequestData }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{r.reference}</p>
          <p className="text-sm text-muted">{DINING_TEXT.placed(when(r.createdAt))}</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${STATUS_STYLE[r.status] ?? "bg-line text-muted"}`}>
          {DINING_TEXT.statuses[r.status] ?? r.status}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand">{DINING_TEXT.meals[r.meal] ?? r.meal}</span>
        <span className="rounded-full bg-line px-3 py-1 font-semibold">
          {r.service === "room" ? DINING_TEXT.room(r.roomNumber) : DINING_TEXT.restaurant}
        </span>
        {r.service !== "room" && r.roomNumber && <span className="text-muted">{DINING_TEXT.forRoom(r.roomNumber)}</span>}
      </div>
      <p className="truncate text-sm text-muted">
        {r.guestName}
        {r.bookingReference && ` · ${DINING_TEXT.booking(r.bookingReference)}`}
      </p>
      <ul className="flex flex-col divide-y divide-line">
        {r.items.map((item) => (
          <li key={item.name} className="flex flex-col gap-1 py-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{item.name}</span>
              <span className="shrink-0 text-sm">{DINING_TEXT.total(item.priceLKR)}</span>
            </div>
            <span className="text-[13px] text-muted">{DINING_TEXT.courses[item.course] ?? item.course}</span>
            {item.specialRequest && (
              <p className="rounded-lg bg-accent/10 px-2.5 py-1.5 text-sm text-ink">
                <span className="font-semibold text-accent">{DINING_TEXT.specialRequest}: </span>
                {item.specialRequest}
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="text-right font-semibold">{DINING_TEXT.total(r.totalLKR)}</p>
    </div>
  );
}
