import { surfaceStyles } from "@/styles/primitives";
import { cn } from "@/utils/cn";
import type { CardProps } from "./Card.types";

/** Reusable bordered surface container with semantic elevation and padding variants. */
export function Card({ as: Tag = "div", variant = "card", id, className, children }: CardProps) {
  return (
    <Tag id={id} className={cn(surfaceStyles[variant], className)}>
      {children}
    </Tag>
  );
}
