import type { ReactNode, TextareaHTMLAttributes } from "react";

export type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: ReactNode;
  hint?: string;
  hintId?: string;
};
