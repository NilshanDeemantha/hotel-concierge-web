"use client";

import { FilterGroup, FilterPillButton, FilterPillCount } from "./FilterPills.styles";
import type { FilterPillsProps } from "./FilterPills.types";

/** Accessible single-select filter pill group used across list screens. */
export function FilterPills<Value extends string = string>({
  label,
  options,
  value,
  onChange,
}: FilterPillsProps<Value>) {
  return (
    <FilterGroup role="group" aria-label={label}>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <FilterPillButton
            key={option.value}
            type="button"
            aria-pressed={active}
            $active={active}
            onClick={() => onChange(option.value)}
          >
            <span>{option.label}</span>
            {option.count !== undefined ? <FilterPillCount $active={active}>{option.count}</FilterPillCount> : null}
          </FilterPillButton>
        );
      })}
    </FilterGroup>
  );
}
