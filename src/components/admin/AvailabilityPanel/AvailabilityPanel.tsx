"use client";

import { LoadError } from "@/components/admin/LoadError";
import { Button } from "@/components/ui/Button";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CardTitle } from "@/styles/elements";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { AvailabilityForm } from "./AvailabilityForm";
import { AvailabilityCard, AvailabilityHeader } from "./AvailabilityPanel.styles";
import type { AvailabilityPanelProps } from "./AvailabilityPanel.types";
import { TakenDaysList } from "./TakenDaysList";
import { useAvailabilityManager } from "./useAvailabilityManager";

/** Room availability calendar and transactional night-blocking/booking editor. */
export function AvailabilityPanel({ room, onClose }: AvailabilityPanelProps) {
  const manager = useAvailabilityManager(room.id);

  if (manager.list.error) return <LoadError message={manager.list.error} onRetry={manager.list.retry} />;
  if (!manager.list.data) return <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice>;

  return (
    <AvailabilityCard variant="panel">
      <AvailabilityHeader>
        <CardTitle>{AVAILABILITY_TEXT.title(`${room.number} · ${room.title}`)}</CardTitle>
        <Button variant="outline" size="sm" onClick={onClose}>
          {AVAILABILITY_TEXT.close}
        </Button>
      </AvailabilityHeader>

      <StatusNotice tone="mutedSm">{AVAILABILITY_TEXT.loadHint}</StatusNotice>

      <AvailabilityCalendar
        monthTitle={manager.monthTitle}
        leadingBlanks={manager.monthGrid.leadingBlanks}
        days={manager.monthGrid.days}
        taken={manager.taken}
        selectedNightSet={manager.selectedNightSet}
        onPrevMonth={() => manager.stepMonth(-1)}
        onNextMonth={() => manager.stepMonth(1)}
        onSelectDay={manager.selectDay}
      />

      <TakenDaysList days={manager.takenThisMonth} taken={manager.taken} />

      <AvailabilityForm
        from={manager.from}
        until={manager.until}
        action={manager.action}
        note={manager.note}
        nightsCount={manager.nights.length}
        problem={manager.problem}
        saving={manager.saving}
        onFromChange={manager.setFrom}
        onUntilChange={manager.setUntil}
        onActionChange={manager.setAction}
        onNoteChange={manager.setNote}
        onSubmit={manager.submit}
      />
    </AvailabilityCard>
  );
}
