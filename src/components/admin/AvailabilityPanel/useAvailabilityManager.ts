import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import { useAvailability } from "@/hooks/admin/useAdminData";
import { Availability } from "@/models/Availability";
import type { AvailabilityAction, DateKey } from "@/types/admin";
import { addDays, buildMonthGrid, dateKey, shiftMonth } from "@/utils/calendar";
import { ServerError } from "@/utils/errors";
import { formatUtcMonthYear } from "@/utils/format";

/** Manages calendar state, conflict validation, and transactional availability updates for one room. */
export function useAvailabilityManager(roomId: string) {
  const [initialToday] = useState<DateKey>(() => dateKey(new Date()));
  const list = useAvailability(roomId);

  const [month, setMonth] = useState(() => initialToday.slice(0, 7));
  const [from, setFrom] = useState<DateKey>(initialToday);
  const [until, setUntil] = useState<DateKey>(() => addDays(initialToday, 1));
  const [action, setAction] = useState<AvailabilityAction>("blocked");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const taken = useMemo(() => Availability.takenDays(list.data ?? []), [list.data]);
  const nights = useMemo(() => Availability.nights(from, until), [from, until]);
  const selectedNightSet = useMemo(() => new Set(nights), [nights]);

  const problem = useMemo(() => {
    const conflicts = action === "free" ? [] : Availability.conflicts(taken, nights);
    return (
      Availability.rangeProblem(from, until, note) ||
      (conflicts.length > 0 ? AVAILABILITY_TEXT.conflict(conflicts) : "")
    );
  }, [action, taken, nights, from, until, note]);

  const monthGrid = useMemo(() => buildMonthGrid(month), [month]);
  const monthTitle = useMemo(() => formatUtcMonthYear(monthGrid.first), [monthGrid.first]);
  const takenThisMonth = useMemo(() => monthGrid.days.filter((day) => taken.has(day)), [monthGrid.days, taken]);

  const stepMonth = useCallback((delta: number) => {
    setMonth((current) => shiftMonth(current, delta));
  }, []);

  const selectDay = useCallback((day: DateKey) => {
    setFrom(day);
    setUntil(addDays(day, 1));
  }, []);

  const submit = useCallback(async () => {
    if (saving) return;
    if (problem) {
      toast.error(problem);
      return;
    }
    setSaving(true);
    try {
      await Availability.apply(roomId, nights, action, note);
      toast.success(AVAILABILITY_TEXT.done[action]);
      setNote("");
    } catch (error) {
      toast.error(error instanceof ServerError ? error.message : AVAILABILITY_TEXT.failed);
    } finally {
      setSaving(false);
    }
  }, [saving, problem, roomId, nights, action, note]);

  return {
    list,
    monthTitle,
    monthGrid,
    taken,
    takenThisMonth,
    nights,
    selectedNightSet,
    from,
    until,
    action,
    note,
    problem,
    saving,
    setFrom,
    setUntil,
    setAction,
    setNote,
    stepMonth,
    selectDay,
    submit,
  };
}
