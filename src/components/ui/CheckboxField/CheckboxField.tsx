import { CheckboxInput, CheckboxLabel } from "./CheckboxField.styles";
import type { CheckboxFieldProps } from "./CheckboxField.types";

/** An accessible 44px-target checkbox paired with its label. */
export function CheckboxField({ label, checked, onChange, bold = false, className, ...rest }: CheckboxFieldProps) {
  return (
    <CheckboxLabel $bold={bold} className={className}>
      <CheckboxInput
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        {...rest}
      />
      {label}
    </CheckboxLabel>
  );
}
