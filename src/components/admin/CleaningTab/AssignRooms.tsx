import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { LoadError } from "@/components/admin/LoadError";
import { listStaffRooms, ROOM_STATE_BADGE, type StaffRoom } from "@/components/room-service/RoomsTab/rooms.utils";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useActiveRooms, useBookings, useCleaningAssignments } from "@/hooks/admin/useAdminData";
import { assignCleaning, listAccessUsersAndInvites } from "@/services/admin.service";
import type { RoomCleaningData } from "@/types/admin";
import type { AccessUserRecord } from "@/types/auth";
import { dateKey } from "@/utils/calendar";
import { getErrorMessage } from "@/utils/errors";
import { formatShortDateTime } from "@/utils/format";
import {
  AssignCard,
  AssignMeta,
  CleaningGrid,
  CleaningHint,
  CleaningProblem,
  CleaningStack,
  CleaningStatusBadge,
  CleaningSubline,
} from "./CleaningTab.styles";

const NOBODY = "";

/** Must match who the server lets clean a room (`admin_assign_cleaning`). */
const cleansRooms = ({ disabled, roles, permissions }: AccessUserRecord) =>
  !disabled && (roles.includes("roomService") || permissions.includes("room_service.charges"));

function AssignRow({ room, staff }: { room: StaffRoom; staff: SelectOption[] }) {
  const [saving, setSaving] = useState<string | null>(null);
  const { assignment, last, state } = room;
  // Someone who left room service stays visible until the room is given to another person.
  const unlisted = assignment && !staff.some(({ value }) => value === assignment.uid);

  async function handleChange(uid: string) {
    setSaving(uid);
    try {
      await assignCleaning(room.id, uid || null);
      const name = staff.find(({ value }) => value === uid)?.label;
      toast.success(name ? CLEANING_TEXT.assignedToast(room.number, name) : CLEANING_TEXT.unassignedToast(room.number));
    } catch (error) {
      toast.error(getErrorMessage(error, CLEANING_TEXT.assignFailed));
    } finally {
      setSaving(null);
    }
  }

  return (
    <AssignCard>
      <SelectField
        label={[CLEANING_TEXT.room(room.number), room.name].filter(Boolean).join(" · ")}
        value={saving ?? assignment?.uid ?? NOBODY}
        disabled={saving !== null}
        options={[
          { value: NOBODY, label: CLEANING_TEXT.nobody },
          ...staff,
          ...(unlisted ? [{ value: assignment.uid, label: assignment.name }] : []),
        ]}
        onChange={(uid) => void handleChange(uid)}
      />
      <AssignMeta>
        <CleaningStatusBadge variant={ROOM_STATE_BADGE[state]} size="xs">
          {CLEANING_TEXT.roomStates[state]}
        </CleaningStatusBadge>
        <CleaningSubline>
          {last
            ? CLEANING_TEXT.lastCleaned(formatShortDateTime(last.submittedAt), CLEANING_TEXT.statuses[last.status])
            : CLEANING_TEXT.neverCleaned}
        </CleaningSubline>
      </AssignMeta>
    </AssignCard>
  );
}

/** Every active room with the staff member who cleans it next. `cleanings` must be newest first. */
export function AssignRooms({ cleanings }: { cleanings: RoomCleaningData[] }) {
  const rooms = useActiveRooms();
  const bookings = useBookings();
  const assignments = useCleaningAssignments();
  const [todayIso] = useState(() => dateKey(new Date()));
  const [staff, setStaff] = useState<SelectOption[]>();
  const [staffFailed, setStaffFailed] = useState(false);

  const loadStaff = useCallback(
    () =>
      listAccessUsersAndInvites().then(
        ({ users }) => {
          setStaff(users.filter(cleansRooms).map((user) => ({ value: user.uid, label: user.displayName || user.email })));
          setStaffFailed(false);
        },
        () => setStaffFailed(true),
      ),
    [],
  );
  useEffect(() => void loadStaff(), [loadStaff]);

  const failed = [rooms, bookings, assignments].find((list) => list.error);
  if (failed) return <LoadError message={failed.error} onRetry={failed.retry} />;
  if (staffFailed) return <LoadError message={CLEANING_TEXT.staffFailed} onRetry={() => void loadStaff()} />;
  if (!rooms.data || !bookings.data || !assignments.data || !staff) {
    return <AdminStatePanel icon="bed" role="status" message={ADMIN_TEXT.loading} />;
  }

  const list = listStaffRooms(
    rooms.data,
    bookings.data.map(({ data }) => data),
    cleanings,
    assignments.data.map(({ data }) => data),
    todayIso,
  ).filter((room) => room.active);
  if (list.length === 0) return <AdminStatePanel icon="bed" message={CLEANING_TEXT.noRooms} />;

  return (
    <CleaningStack>
      {staff.length === 0 ? (
        <CleaningProblem role="status">{CLEANING_TEXT.noStaff}</CleaningProblem>
      ) : (
        <CleaningHint>{CLEANING_TEXT.assignHint}</CleaningHint>
      )}
      <CleaningGrid>
        {list.map((room) => (
          <AssignRow key={room.id} room={room} staff={staff} />
        ))}
      </CleaningGrid>
    </CleaningStack>
  );
}
