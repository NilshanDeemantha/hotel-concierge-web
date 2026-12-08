import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { tw } from "@/styles/tw";

export const BookingsStack = tw("div", "flex flex-col gap-4");
export const BookingsGrid = tw("ul", "grid gap-3 @3xl:grid-cols-2");

export const BookingCardFrame = tw(Card, "flex flex-col gap-2");
export const BookingHeaderRow = tw("div", "flex items-start justify-between gap-3");
export const BookingIdentity = tw("div", "min-w-0");
export const BookingReference = tw("p", "font-semibold");
export const BookingGuestName = tw("p", "truncate text-sm text-muted");
export const BookingStatusBadge = tw(Badge, "shrink-0");
export const BookingStayLine = tw("p", "text-sm");
export const BookingTotal = tw("p", "font-semibold");
export const BookingStatusNote = tw("p", "text-sm text-muted");
export const BookingTimestamp = tw("p", "text-xs text-muted");
