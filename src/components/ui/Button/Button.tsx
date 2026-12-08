import { StyledButton } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

/** Reusable button primitive aligned with the app's visual variants and sizing tokens. */
export function Button({
  type = "button",
  variant = "primary",
  size = "lg",
  fullWidth = false,
  ...rest
}: ButtonProps) {
  return <StyledButton type={type} $variant={variant} $size={size} $fullWidth={fullWidth} {...rest} />;
}
