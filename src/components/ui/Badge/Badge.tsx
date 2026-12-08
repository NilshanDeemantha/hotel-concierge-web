import { StyledBadge } from "./Badge.styles";
import type { BadgeProps } from "./Badge.types";

/** Reusable pill badge for statuses, counts, and metadata tags. */
export function Badge({ variant = "brand", size = "md", ...rest }: BadgeProps) {
  return <StyledBadge $variant={variant} $size={size} {...rest} />;
}
