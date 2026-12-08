import type { ReactNode } from "react";
import type { surfaceStyles } from "@/styles/primitives";

export type CardVariant = Exclude<keyof typeof surfaceStyles, "base">;

export type CardProps = {
  as?: "div" | "li" | "section" | "article";
  variant?: CardVariant;
  id?: string;
  className?: string;
  children: ReactNode;
};
