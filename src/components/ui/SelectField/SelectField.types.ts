import type { ReactNode, SelectHTMLAttributes } from "react";

export type SelectOption<Value extends string = string> = {
  value: Value;
  label: string;
};

export type SelectFieldProps<Value extends string = string> = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "onChange"
> & {
  label: ReactNode;
  value: Value;
  options: ReadonlyArray<SelectOption<Value>>;
  onChange: (value: Value) => void;
};
