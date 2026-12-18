import { Button } from "@/components/ui/Button";
import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const AccessPageRoot = tw("div", "flex flex-col gap-5");

export const AccessKpiGrid = tw("div", "grid grid-cols-1 gap-3 sm:grid-cols-3");
export const AccessKpiCard = tw(
  "div",
  "liquid-glass liquid-glass-border flex items-center gap-3.5 rounded-2xl px-4 py-3.5",
);
export const AccessKpiIcon = tw(
  "span",
  "relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand",
);
export const AccessKpiValue = tw("p", "relative z-10 text-lg font-bold tracking-tight text-ink tabular-nums");
export const AccessKpiLabel = tw("p", "relative z-10 text-xs font-medium text-muted");

export const AccessSectionCard = tw(
  "section",
  "liquid-glass liquid-glass-border flex flex-col gap-4 rounded-[26px] p-5 sm:p-6",
);
export const AccessSectionHeader = tw("div", "relative z-10 flex flex-wrap items-start justify-between gap-3");
export const AccessSectionTitle = tw("h2", "font-serif text-lg font-semibold text-ink");
export const AccessSectionSubtitle = tw("p", "mt-0.5 text-sm text-muted");

export const InviteFormGrid = tw("form", "relative z-10 flex flex-col gap-4");
export const InviteEmailRow = tw("div", "grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_auto]");

export const ToggleGroupBox = tw("div", "flex flex-col gap-2");
export const ToggleGroupLabel = tw("p", "text-[11px] font-bold tracking-wider text-muted uppercase");
export const ToggleChipGrid = tw("div", "flex flex-wrap gap-2");

export const RoleChipButton = tw("button", ({ $selected }: { $selected?: boolean }) =>
  cn(
    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
    $selected
      ? "border-brand bg-brand text-white shadow-xs"
      : "border-line bg-white/80 text-ink hover:border-brand/50 hover:bg-brand-soft/60",
  ),
);

export const PermChipButton = tw("button", ({ $selected }: { $selected?: boolean }) =>
  cn(
    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
    $selected
      ? "border-brand-deep bg-brand-deep text-white shadow-xs"
      : "border-line bg-white/75 text-muted hover:border-brand/40 hover:text-ink",
  ),
);

export const InviteLinkBanner = tw(
  "div",
  "relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/25 bg-brand-soft/70 px-4 py-3",
);
export const InviteLinkMeta = tw("div", "min-w-0 flex-1");
export const InviteLinkHeading = tw("p", "text-xs font-semibold text-brand");
export const InviteLinkUrl = tw("code", "block max-w-full truncate text-xs font-medium text-ink");

export const ToolbarRow = tw("div", "relative z-10 flex flex-wrap items-center justify-between gap-3");
export const FilterGroup = tw("div", "flex flex-wrap gap-2");
export const FilterPill = tw("button", ({ $active }: { $active?: boolean }) =>
  cn(
    "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition",
    $active ? "border-brand bg-brand text-white" : "border-line bg-white/80 text-ink hover:border-brand/50",
  ),
);
export const SearchBox = tw("div", "relative min-w-[220px] flex-1 sm:max-w-xs");
export const SearchIconWrap = tw("span", "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted");
export const SearchInput = tw(
  "input",
  "w-full rounded-full border border-line bg-white/85 py-1.5 pr-4 pl-9 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none",
);

export const UserList = tw("div", "relative z-10 flex flex-col gap-3");
export const UserRowCard = tw(
  "div",
  "flex flex-col gap-3 rounded-2xl border border-line bg-surface/85 p-4",
);
export const UserHeaderRow = tw("div", "flex flex-wrap items-center justify-between gap-2");
export const UserIdentity = tw("div", "min-w-0");
export const UserNameText = tw("p", "truncate text-sm font-semibold text-ink");
export const UserEmailText = tw("p", "truncate text-xs text-muted");
export const UserActions = tw("div", "flex items-center gap-2");
export const AccessSaveButton = tw(Button, "shrink-0");

export const InviteRowCard = tw(
  "div",
  "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface/85 px-4 py-3",
);
export const InviteMeta = tw("div", "flex min-w-0 flex-col gap-1");
export const BadgeStrip = tw("div", "flex flex-wrap items-center gap-1.5");
