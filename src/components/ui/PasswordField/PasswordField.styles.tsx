import { fieldStyles } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const PasswordFieldGroup = tw("div", "flex flex-col gap-1.5");
export const PasswordFieldLabel = tw("label", "text-sm font-semibold");
export const PasswordFrame = tw(
  "div",
  "flex h-12 items-center gap-1 rounded-xl border border-line bg-bg pr-0.5 pl-3.5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent",
);
export const PasswordInput = tw("input", "h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none");
export const PasswordToggle = tw("button", "flex size-11 flex-none items-center justify-center rounded-[10px] text-muted");
export const PasswordHint = tw("p", fieldStyles.hint);
