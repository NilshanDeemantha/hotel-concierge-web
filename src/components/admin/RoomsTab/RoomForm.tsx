import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { TextField } from "@/components/ui/TextField";
import { ROOM_LIMITS, ROOM_TYPES } from "@/constants/domain";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { CardTitle } from "@/styles/elements";
import type { RoomType } from "@/types/room";
import { RoomAmenitiesField } from "./RoomAmenitiesField";
import { RoomPhotosField } from "./RoomPhotosField";
import {
  RoomFormActions,
  RoomFormCard,
  RoomFormGrid,
  RoomFormRoot,
  RoomSaveButton,
  RoomTimesNotice,
} from "./RoomsTab.styles";
import type { RoomFormProps } from "./RoomsTab.types";

const ROOM_TYPE_OPTIONS: ReadonlyArray<SelectOption<RoomType>> = ROOM_TYPES.map((type) => ({
  value: type,
  label: type,
}));

export function RoomForm({
  room,
  isExisting,
  saving,
  uploadingCount,
  onPatch,
  onSelectType,
  onApplyDefaults,
  onToggleAmenity,
  onAddPhotos,
  onRemovePhoto,
  onSubmit,
  onCancel,
}: RoomFormProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <RoomFormCard variant="panel">
      <RoomFormRoot onSubmit={handleSubmit}>
        <CardTitle>{isExisting ? ROOMS_TEXT.formTitleEdit : ROOMS_TEXT.formTitleNew}</CardTitle>

        <RoomFormGrid>
          <TextField
            label={ROOMS_TEXT.number}
            value={room.number}
            maxLength={ROOM_LIMITS.maxNumberLength}
            required
            onChange={(event) => onPatch({ number: event.target.value.trim() })}
          />
          <TextField
            label={ROOMS_TEXT.name}
            value={room.name}
            maxLength={ROOM_LIMITS.maxNameLength}
            required
            onChange={(event) => onPatch({ name: event.target.value })}
          />
          <SelectField
            label={ROOMS_TEXT.type}
            value={room.type}
            options={ROOM_TYPE_OPTIONS}
            onChange={(type) => onSelectType(type, !isExisting)}
          />
          <TextField
            label={ROOMS_TEXT.price}
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            required
            value={room.price || ""}
            onChange={(event) => onPatch({ price: Math.round(Number(event.target.value)) })}
          />
          <TextField
            label={ROOMS_TEXT.checkIn}
            type="time"
            required
            value={room.checkIn}
            onChange={(event) => onPatch({ checkIn: event.target.value })}
          />
          <TextField
            label={ROOMS_TEXT.checkOut}
            type="time"
            required
            value={room.checkOut}
            onChange={(event) => onPatch({ checkOut: event.target.value })}
          />
          <RoomTimesNotice role="alert" tone={room.timesProblem ? "error" : "mutedSm"}>
            {room.timesProblem || ROOMS_TEXT.timesHint}
          </RoomTimesNotice>
        </RoomFormGrid>

        <RoomAmenitiesField
          room={room}
          isExisting={isExisting}
          onToggle={onToggleAmenity}
          onApplyDefaults={onApplyDefaults}
        />

        <RoomPhotosField
          room={room}
          uploadingCount={uploadingCount}
          onAddPhotos={onAddPhotos}
          onRemovePhoto={onRemovePhoto}
        />

        <TextareaField
          label={ROOMS_TEXT.notice}
          value={room.notice}
          maxLength={ROOM_LIMITS.maxNoticeLength}
          hint={ROOMS_TEXT.noticeHint}
          hintId="notice-hint"
          onChange={(event) => onPatch({ notice: event.target.value })}
        />

        <CheckboxField
          label={ROOMS_TEXT.active}
          checked={room.active}
          bold
          onChange={(active) => onPatch({ active })}
        />

        <RoomFormActions>
          <RoomSaveButton type="submit" fullWidth disabled={saving || uploadingCount > 0}>
            {saving ? ROOMS_TEXT.saving : ROOMS_TEXT.save}
          </RoomSaveButton>
          <Button variant="outline" size="sm" onClick={onCancel}>
            {ROOMS_TEXT.cancel}
          </Button>
        </RoomFormActions>
      </RoomFormRoot>
    </RoomFormCard>
  );
}
