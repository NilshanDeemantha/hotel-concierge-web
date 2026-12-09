import { FieldLabel } from "@/styles/elements";
import { FieldSelect } from "./SelectField.styles";
import type { SelectFieldProps } from "./SelectField.types";

/** A labelled dropdown select sharing the design system's input styling. */
export function SelectField<Value extends string = string>({
  label,
  value,
  options,
  onChange,
  className,
  ...selectProps
}: SelectFieldProps<Value>) {
  return (
    <FieldLabel>
      {label}
      <FieldSelect
        className={className}
        value={value}
        onChange={(event) => onChange(event.target.value as Value)}
        {...selectProps}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </FieldSelect>
    </FieldLabel>
  );
}
