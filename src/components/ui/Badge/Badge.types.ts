import type { HTMLAttributes } from "react";
import type { BadgeSize, BadgeVariant } from "@/styles/primitives";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
};
