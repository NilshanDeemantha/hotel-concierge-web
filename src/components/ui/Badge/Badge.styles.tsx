import { type BadgeSize, type BadgeVariant, getBadgeClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const StyledBadge = tw(
  "span",
  ({ $variant = "brand", $size = "md" }: { $variant?: BadgeVariant; $size?: BadgeSize }) =>
    getBadgeClassName({ variant: $variant, size: $size }),
);
