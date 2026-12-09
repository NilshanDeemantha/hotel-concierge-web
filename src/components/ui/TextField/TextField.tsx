import { FieldHint, FieldInput, FieldLabel } from "@/styles/elements";
import type { TextFieldProps } from "./TextField.types";

/** A labelled text/number/date/time input with optional helper text. */
export function TextField({ label, hint, className, ...input }: TextFieldProps) {
  return (
    <FieldLabel>
      {label}
      <FieldInput className={className} {...input} />
      {hint ? <FieldHint>{hint}</FieldHint> : null}
    </FieldLabel>
  );
}
