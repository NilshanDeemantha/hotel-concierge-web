import type { FormEvent } from "react";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { TextField } from "@/components/ui/TextField";
import { AVAILABILITY_LIMITS } from "@/constants/domain";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import type { AvailabilityAction } from "@/types/admin";
import { addDays } from "@/utils/calendar";
import {
  ApplyAvailabilityButton,
  AvailabilityFieldsGrid,
  AvailabilityFormRoot,
  SubSectionTitle,
} from "./AvailabilityPanel.styles";
import type { AvailabilityFormProps } from "./AvailabilityPanel.types";

const ACTION_OPTIONS: ReadonlyArray<SelectOption<AvailabilityAction>> = Object.entries(AVAILABILITY_TEXT.actions).map(
  ([value, label]) => ({ value: value as AvailabilityAction, label }),
);

export function AvailabilityForm({
  from,
  until,
  action,
  note,
  nightsCount,
  problem,
  saving,
  onFromChange,
  onUntilChange,
  onActionChange,
  onNoteChange,
  onSubmit,
}: AvailabilityFormProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <AvailabilityFormRoot onSubmit={handleSubmit}>
      <SubSectionTitle>{AVAILABILITY_TEXT.change}</SubSectionTitle>
      <AvailabilityFieldsGrid>
        <TextField
          label={AVAILABILITY_TEXT.from}
          type="date"
          required
          value={from}
          onChange={(event) => onFromChange(event.target.value)}
        />
        <TextField
          label={AVAILABILITY_TEXT.until}
          type="date"
          required
          value={until}
          min={addDays(from, 1)}
          onChange={(event) => onUntilChange(event.target.value)}
        />
        <SelectField
          label={AVAILABILITY_TEXT.action}
          value={action}
          options={ACTION_OPTIONS}
          onChange={onActionChange}
        />
        <TextField
          label={AVAILABILITY_TEXT.note}
          value={note}
          maxLength={AVAILABILITY_LIMITS.maxNoteLength}
          placeholder={AVAILABILITY_TEXT.notePlaceholder}
          onChange={(event) => onNoteChange(event.target.value)}
        />
      </AvailabilityFieldsGrid>

      <StatusNotice role="alert" tone={problem ? "error" : "mutedSm"}>
        {problem || `${AVAILABILITY_TEXT.nights(nightsCount)}. ${AVAILABILITY_TEXT.untilHint}`}
      </StatusNotice>

      <ApplyAvailabilityButton type="submit" fullWidth disabled={saving || Boolean(problem)}>
        {saving ? AVAILABILITY_TEXT.applying : AVAILABILITY_TEXT.apply}
      </ApplyAvailabilityButton>
    </AvailabilityFormRoot>
  );
}
