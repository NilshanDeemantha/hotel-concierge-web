export type FilterOption<Value extends string = string> = {
  value: Value;
  label: string;
  count?: number;
};

export type FilterPillsProps<Value extends string = string> = {
  label: string;
  options: ReadonlyArray<FilterOption<Value>>;
  value: Value;
  onChange: (value: Value) => void;
};
