import { Icon } from "@/components/ui/Icon";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import {
  CalendarMonthLabel,
  CalendarNavRow,
  CalendarStepBtn,
  DayCellButton,
  DaysGrid,
  LegendItem,
  LegendList,
  LegendSwatch,
  WeekdayRow,
} from "./AvailabilityPanel.styles";
import type { AvailabilityCalendarProps } from "./AvailabilityPanel.types";

const STATUS_ENTRIES = Object.entries(AVAILABILITY_TEXT.status);

export function AvailabilityCalendar({
  monthTitle,
  leadingBlanks,
  days,
  taken,
  selectedNightSet,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
}: AvailabilityCalendarProps) {
  return (
    <>
      <CalendarNavRow>
        <CalendarStepBtn type="button" aria-label={AVAILABILITY_TEXT.prevMonth} onClick={onPrevMonth}>
          <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
        </CalendarStepBtn>
        <CalendarMonthLabel aria-live="polite">{monthTitle}</CalendarMonthLabel>
        <CalendarStepBtn type="button" aria-label={AVAILABILITY_TEXT.nextMonth} onClick={onNextMonth}>
          <Icon name="chevronRight" size={18} strokeWidth={2.2} />
        </CalendarStepBtn>
      </CalendarNavRow>

      <WeekdayRow>
        {AVAILABILITY_TEXT.weekdays.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </WeekdayRow>

      <DaysGrid>
        {Array.from({ length: leadingBlanks }, (_, index) => (
          <span key={`blank-${index}`} />
        ))}
        {days.map((day) => {
          const entry = taken.get(day);
          const selected = selectedNightSet.has(day);
          return (
            <DayCellButton
              key={day}
              type="button"
              title={entry?.note}
              aria-label={AVAILABILITY_TEXT.dayAria(day, AVAILABILITY_TEXT.status[entry?.status ?? "free"])}
              aria-pressed={selected}
              $status={entry?.status}
              $selected={selected}
              onClick={() => onSelectDay(day)}
            >
              {Number(day.slice(8))}
            </DayCellButton>
          );
        })}
      </DaysGrid>

      <LegendList>
        {STATUS_ENTRIES.map(([key, label]) => (
          <LegendItem key={key}>
            <LegendSwatch $status={key} />
            {label}
          </LegendItem>
        ))}
      </LegendList>
    </>
  );
}
