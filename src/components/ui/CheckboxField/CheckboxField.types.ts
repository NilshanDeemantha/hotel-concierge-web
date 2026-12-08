import type { InputHTMLAttributes, ReactNode } from "react";

export type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> & {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  bold?: boolean;
};
