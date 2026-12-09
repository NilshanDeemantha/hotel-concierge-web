import { FieldLabel, FieldTextarea } from "@/styles/elements";
import { TextareaHint } from "./TextareaField.styles";
import type { TextareaFieldProps } from "./TextareaField.types";

/** A labelled multiline textarea with optional accessible hint text. */
export function TextareaField({ label, hint, hintId, className, ...textareaProps }: TextareaFieldProps) {
  return (
    <FieldLabel>
      {label}
      <FieldTextarea className={className} aria-describedby={hint ? hintId : undefined} {...textareaProps} />
      {hint ? <TextareaHint id={hintId}>{hint}</TextareaHint> : null}
    </FieldLabel>
  );
}
