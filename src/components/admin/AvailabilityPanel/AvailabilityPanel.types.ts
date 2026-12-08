import type { Room } from "@/models/Room";
import type { AvailabilityAction, DateKey, DayEntry } from "@/types/admin";

export type AvailabilityPanelProps = {
  room: Room;
  onClose: () => void;
};

export type AvailabilityCalendarProps = {
  monthTitle: string;
  leadingBlanks: number;
  days: DateKey[];
  taken: Map<DateKey, DayEntry>;
  selectedNightSet: Set<DateKey>;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDay: (day: DateKey) => void;
};

export type TakenDaysListProps = {
  days: DateKey[];
  taken: Map<DateKey, DayEntry>;
};

export type AvailabilityFormProps = {
  from: DateKey;
  until: DateKey;
  action: AvailabilityAction;
  note: string;
  nightsCount: number;
  problem: string;
  saving: boolean;
  onFromChange: (value: DateKey) => void;
  onUntilChange: (value: DateKey) => void;
  onActionChange: (value: AvailabilityAction) => void;
  onNoteChange: (value: string) => void;
  onSubmit: () => void;
};
