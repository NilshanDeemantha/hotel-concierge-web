import { type ButtonSize, type ButtonVariant, getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const StyledButton = tw(
  "button",
  ({
    $variant = "primary",
    $size = "lg",
    $fullWidth = false,
  }: {
    $variant?: ButtonVariant;
    $size?: ButtonSize;
    $fullWidth?: boolean;
  }) => getButtonClassName({ variant: $variant, size: $size, fullWidth: $fullWidth }),
);
