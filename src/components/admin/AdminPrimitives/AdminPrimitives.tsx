"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const AdminStatsGrid = tw("ul", ({ $columns }: { $columns?: 3 | 4 | 5 }) =>
  cn(
    "grid grid-cols-2 gap-3",
    $columns === 3 ? "@2xl:grid-cols-3" : $columns === 5 ? "@3xl:grid-cols-3 @6xl:grid-cols-5" : "@4xl:grid-cols-4",
  ),
);

const STAT_ICON_TONES = {
  brand: "border-white/80 bg-brand-soft/90 text-brand",
  accent: "border-accent/25 bg-accent/12 text-accent",
  ok: "border-ok/25 bg-ok/12 text-ok",
  warning: "border-warning/30 bg-warning/15 text-warning-ink",
  danger: "border-danger/25 bg-danger-soft text-danger-ink",
} as const;

export type StatTone = keyof typeof STAT_ICON_TONES;

const StatCardFrame = tw(
  "li",
  "liquid-glass liquid-glass-border flex flex-col items-start gap-2.5 rounded-[22px] px-4 py-3.5 @xl:flex-row @xl:items-center @xl:gap-3.5",
);
const StatIconBox = tw("span", ({ $tone }: { $tone: StatTone }) =>
  cn("flex size-11 shrink-0 items-center justify-center rounded-2xl border shadow-xs", STAT_ICON_TONES[$tone]),
);
const StatBody = tw("div", "w-full min-w-0");
const StatValue = tw("p", ({ $compact }: { $compact?: boolean }) =>
  cn(
    "font-serif leading-tight font-semibold break-words text-ink tabular-nums",
    $compact ? "text-base @xl:text-lg" : "text-xl @xl:text-2xl",
  ),
);
const StatLabel = tw("p", "mt-0.5 text-xs font-medium text-muted");
const StatHint = tw("p", "mt-0.5 text-[11px] font-medium text-muted/80 tabular-nums");

export function AdminStatCard({
  icon,
  value,
  label,
  hint,
  tone = "brand",
  compactValue = false,
}: {
  icon: IconName;
  value: string | number;
  label: string;
  hint?: string;
  tone?: StatTone;
  compactValue?: boolean;
}) {
  return (
    <StatCardFrame>
      <StatIconBox $tone={tone} aria-hidden="true">
        <Icon name={icon} size={19} strokeWidth={2} />
      </StatIconBox>
      <StatBody>
        <StatValue $compact={compactValue}>{value}</StatValue>
        <StatLabel>{label}</StatLabel>
        {hint ? <StatHint>{hint}</StatHint> : null}
      </StatBody>
    </StatCardFrame>
  );
}

export const AdminToolbar = tw("div", ({ $stacked }: { $stacked?: boolean }) =>
  cn("flex flex-col gap-3", !$stacked && "@3xl:flex-row @3xl:items-start @3xl:justify-between"),
);

const SearchShell = tw("div", ({ $fullWidth }: { $fullWidth?: boolean }) =>
  cn(
    "liquid-glass-pill relative flex h-10 w-full items-center gap-2 rounded-full px-3.5 focus-within:border-brand!",
    !$fullWidth && "@3xl:w-72 @3xl:shrink-0",
  ),
);
const SearchInput = tw(
  "input",
  "w-full min-w-0 bg-transparent text-sm font-medium text-ink placeholder:text-muted/80 focus:outline-none",
);
const SearchClearButton = tw(
  "button",
  "flex size-6 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-brand-soft hover:text-brand",
);

export function AdminSearchInput({
  value,
  placeholder,
  ariaLabel,
  onChange,
  fullWidth = false,
  className,
}: {
  value: string;
  placeholder: string;
  ariaLabel: string;
  onChange: (next: string) => void;
  fullWidth?: boolean;
  className?: string;
}) {
  return (
    <SearchShell $fullWidth={fullWidth} className={className}>
      <Icon name="search" size={16} strokeWidth={2.1} className="shrink-0 text-brand" />
      <SearchInput
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <SearchClearButton type="button" aria-label="Clear search" onClick={() => onChange("")}>
          <Icon name="close" size={14} strokeWidth={2.4} />
        </SearchClearButton>
      ) : null}
    </SearchShell>
  );
}

const DateBarShell = tw(
  "div",
  "liquid-glass liquid-glass-border flex flex-wrap items-center gap-2.5 rounded-[22px] px-4 py-3",
);
const DateBarLabel = tw(
  "span",
  "inline-flex w-full items-center gap-1.5 text-xs font-bold tracking-wider whitespace-nowrap text-brand uppercase @2xl:w-auto",
);
const DateInputsGroup = tw("div", "flex flex-1 flex-wrap items-center gap-2.5");
const DateFieldLabel = tw("label", "inline-flex items-center gap-2 text-xs font-semibold text-muted");
const DateFieldName = tw("span", "w-9 shrink-0 @2xl:w-auto");
const DateFieldInput = tw(
  "input",
  "h-9 rounded-xl border border-brand/18 bg-white/85 px-3 text-xs font-medium text-ink tabular-nums focus:border-brand focus:bg-white focus:outline-none",
);
const DateClearButton = tw(
  "button",
  "liquid-glass-pill inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold text-brand transition-colors hover:bg-white",
);

export function AdminDateRangeFilter({
  label,
  from,
  to,
  fromLabel = "From",
  toLabel = "To",
  clearLabel = "Clear dates",
  onFromChange,
  onToChange,
  onClear,
}: {
  label: string;
  from: string;
  to: string;
  fromLabel?: string;
  toLabel?: string;
  clearLabel?: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onClear: () => void;
}) {
  const hasRange = Boolean(from || to);
  return (
    <DateBarShell>
      <DateBarLabel>
        <Icon name="calendarCheck" size={15} strokeWidth={2} />
        <span>{label}</span>
      </DateBarLabel>
      <DateInputsGroup>
        <DateFieldLabel>
          <DateFieldName>{fromLabel}</DateFieldName>
          <DateFieldInput
            type="date"
            value={from}
            max={to || undefined}
            aria-label={`${label} ${fromLabel}`}
            onChange={(event) => onFromChange(event.target.value)}
          />
        </DateFieldLabel>
        <DateFieldLabel>
          <DateFieldName>{toLabel}</DateFieldName>
          <DateFieldInput
            type="date"
            value={to}
            min={from || undefined}
            aria-label={`${label} ${toLabel}`}
            onChange={(event) => onToChange(event.target.value)}
          />
        </DateFieldLabel>
        {hasRange ? (
          <DateClearButton type="button" onClick={onClear}>
            <Icon name="close" size={13} strokeWidth={2.4} />
            <span>{clearLabel}</span>
          </DateClearButton>
        ) : null}
      </DateInputsGroup>
    </DateBarShell>
  );
}

const StateCardShell = tw(
  "div",
  "liquid-glass liquid-glass-border flex flex-col items-center justify-center gap-3 rounded-[26px] px-6 py-12 text-center",
);
const StateIconCircle = tw(
  "span",
  "flex size-12 items-center justify-center rounded-2xl border border-white/80 bg-brand-soft/85 text-brand shadow-xs",
);
const StateMessage = tw("p", "max-w-[44ch] text-sm font-medium text-muted");

export function AdminStatePanel({
  icon,
  message,
  action,
  role,
}: {
  icon: IconName;
  message: string;
  action?: ReactNode;
  role?: "alert" | "status";
}) {
  return (
    <StateCardShell role={role}>
      <StateIconCircle aria-hidden="true">
        <Icon name={icon} size={22} strokeWidth={2} />
      </StateIconCircle>
      <StateMessage>{message}</StateMessage>
      {action}
    </StateCardShell>
  );
}
