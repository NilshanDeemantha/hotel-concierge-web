import { StatusNotice } from "@/components/ui/StatusNotice";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import {
  SubSectionTitle,
  TakenDayLabel,
  TakenDayNote,
  TakenList,
  TakenSection,
} from "./AvailabilityPanel.styles";
import type { TakenDaysListProps } from "./AvailabilityPanel.types";

export function TakenDaysList({ days, taken }: TakenDaysListProps) {
  return (
    <TakenSection>
      <SubSectionTitle>{AVAILABILITY_TEXT.taken}</SubSectionTitle>
      {days.length === 0 ? <StatusNotice tone="mutedSm">{AVAILABILITY_TEXT.noneTaken}</StatusNotice> : null}
      <TakenList>
        {days.map((day) => {
          const entry = taken.get(day);
          if (!entry) return null;
          return (
            <li key={day}>
              <TakenDayLabel>{AVAILABILITY_TEXT.dayLabel(day)}</TakenDayLabel> · {AVAILABILITY_TEXT.status[entry.status]}
              {entry.note ? <TakenDayNote> · {entry.note}</TakenDayNote> : null}
            </li>
          );
        })}
      </TakenList>
    </TakenSection>
  );
}
