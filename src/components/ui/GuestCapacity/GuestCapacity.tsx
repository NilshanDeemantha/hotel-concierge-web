import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

type GuestCapacityProps = {
  maxGuests: number;
  size?: number;
  showLabel?: boolean;
  compact?: boolean;
  className?: string;
};

const MAX_RENDERED_ICONS = 6;

/** Displays visual person icons matching a room's head count alongside its capacity label. */
export function GuestCapacity({
  maxGuests,
  size = 15,
  showLabel = true,
  compact = false,
  className,
}: GuestCapacityProps) {
  const safeCount = Math.max(1, Math.round(maxGuests));
  const label = `Up to ${safeCount} ${safeCount === 1 ? "guest" : "guests"}`;
  const iconCount = Math.min(safeCount, MAX_RENDERED_ICONS);
  const overflow = safeCount - iconCount;

  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap", className)} title={label}>
      <span className="inline-flex items-center -space-x-1 text-brand" aria-hidden="true">
        {Array.from({ length: iconCount }, (_, index) => (
          <Icon key={index} name="user" size={size} strokeWidth={2.1} />
        ))}
        {overflow > 0 ? <span className="pl-1.5 text-[11px] font-bold text-brand">+{overflow}</span> : null}
      </span>
      {showLabel ? <span>{compact ? `${safeCount} max` : label}</span> : <span className="sr-only">{label}</span>}
    </span>
  );
}
