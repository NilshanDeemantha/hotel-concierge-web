import type { ButtonHTMLAttributes } from "react";
import type { ButtonSize, ButtonVariant } from "@/styles/primitives";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};
