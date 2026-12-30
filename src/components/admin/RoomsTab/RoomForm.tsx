import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { TextField } from "@/components/ui/TextField";
import { ROOM_LIMITS, ROOM_TYPES } from "@/constants/domain";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { CardTitle } from "@/styles/elements";
import type { RoomType } from "@/types/room";
import { formatCurrency } from "@/utils/format";
import { RoomAmenitiesField } from "./RoomAmenitiesField";
import { RoomPhotosField } from "./RoomPhotosField";
import {
  DiscountFieldError,
  DiscountFieldHint,
  DiscountPreviewBadge,
  DiscountPreviewBox,
  DiscountPreviewField,
  DiscountPreviewInput,
  RoomFormActions,
  RoomFormCard,
  RoomFormGrid,
  RoomFormHeader,
  RoomFormRoot,
  RoomFormSection,
  RoomFormSectionTitle,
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
    <RoomFormCard>
      <RoomFormRoot onSubmit={handleSubmit}>
        <RoomFormHeader>
          <CardTitle>
            {isExisting && room.number ? `${ROOMS_TEXT.formTitleEdit} · ${room.displayNumber}` : isExisting ? ROOMS_TEXT.formTitleEdit : ROOMS_TEXT.formTitleNew}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onCancel}>
            {ROOMS_TEXT.cancel}
          </Button>
        </RoomFormHeader>

        <RoomFormSection>
          <RoomFormSectionTitle>{ROOMS_TEXT.sectionIdentity}</RoomFormSectionTitle>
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
            <div>
              <TextField
                label={ROOMS_TEXT.maxGuests}
                type="number"
                inputMode="numeric"
                min={ROOM_LIMITS.minMaxGuests}
                max={ROOM_LIMITS.maxMaxGuests}
                step={1}
                required
                value={room.maxGuests || ""}
                onChange={(event) => {
                  const raw = event.target.value;
                  onPatch({ maxGuests: raw === "" ? 0 : Math.round(Number(raw)) });
                }}
              />
              {room.maxGuestsProblem ? (
                <DiscountFieldError role="alert">{room.maxGuestsProblem}</DiscountFieldError>
              ) : (
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <GuestCapacity maxGuests={room.maxGuests} size={14} className="text-xs font-semibold text-ink" />
                  <DiscountFieldHint>{ROOMS_TEXT.maxGuestsHint}</DiscountFieldHint>
                </div>
              )}
            </div>
          </RoomFormGrid>
        </RoomFormSection>

        <RoomFormSection>
          <RoomFormSectionTitle>{ROOMS_TEXT.sectionPricing}</RoomFormSectionTitle>
          <RoomFormGrid>
            <div className="@xl:col-span-2">
              <TextField
                label={ROOMS_TEXT.price}
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                required
                value={room.price || ""}
                onChange={(event) => {
                  const raw = event.target.value;
                  onPatch({ price: raw === "" ? 0 : Math.round(Number(raw)) });
                }}
              />
            </div>
            <div>
              <TextField
                label={ROOMS_TEXT.discountPercent}
                type="number"
                inputMode="numeric"
                min={ROOM_LIMITS.minDiscountPercent}
                max={ROOM_LIMITS.maxDiscountPercent}
                step={1}
                placeholder={ROOMS_TEXT.noDiscount}
                value={room.discountPercent || ""}
                onChange={(event) => {
                  const raw = event.target.value;
                  onPatch({ discountPercent: raw === "" ? 0 : Math.round(Number(raw)) });
                }}
              />
              {room.discountProblem ? (
                <DiscountFieldError role="alert">{room.discountProblem}</DiscountFieldError>
              ) : (
                <DiscountFieldHint>{ROOMS_TEXT.discountHint}</DiscountFieldHint>
              )}
            </div>
            <DiscountPreviewField>
              {ROOMS_TEXT.discountedPrice}
              <DiscountPreviewBox>
                <DiscountPreviewInput
                  type="text"
                  readOnly
                  aria-readonly="true"
                  tabIndex={-1}
                  value={room.effectivePrice > 0 && !room.discountProblem ? formatCurrency(room.effectivePrice) : "—"}
                />
                {room.hasDiscount ? (
                  <DiscountPreviewBadge variant="accent" size="xs">
                    {ROOMS_TEXT.discountBadge(room.discountPercent)}
                  </DiscountPreviewBadge>
                ) : null}
              </DiscountPreviewBox>
              <DiscountFieldHint>
                {room.hasDiscount
                  ? `${ROOMS_TEXT.savingsPerNight(room.savingsAmount)} · Rounded to nearest rupee.`
                  : ROOMS_TEXT.discountedPriceHint}
              </DiscountFieldHint>
            </DiscountPreviewField>
            <div>
              <TextField
                label={ROOMS_TEXT.halfBoardMealPrice}
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                required
                value={room.halfBoardMealPrice === 0 ? "0" : room.halfBoardMealPrice}
                onChange={(event) => {
                  const raw = event.target.value;
                  onPatch({ halfBoardMealPrice: raw === "" ? 0 : Math.max(0, Math.round(Number(raw))) });
                }}
              />
              <DiscountFieldHint>{ROOMS_TEXT.halfBoardMealHint}</DiscountFieldHint>
            </div>
            <DiscountPreviewField>
              {ROOMS_TEXT.halfBoardTotal}
              <DiscountPreviewBox>
                <DiscountPreviewInput
                  type="text"
                  readOnly
                  aria-readonly="true"
                  tabIndex={-1}
                  value={room.effectivePrice > 0 ? formatCurrency(room.effectiveHalfBoardPrice) : "—"}
                />
                <DiscountPreviewBadge variant="brand" size="xs">
                  {ROOMS_TEXT.halfBoardTotalBadge}
                </DiscountPreviewBadge>
              </DiscountPreviewBox>
              <DiscountFieldHint>
                {room.effectivePrice > 0
                  ? `${formatCurrency(room.effectivePrice)} BB + ${formatCurrency(room.halfBoardMealPrice)} (1 meal)`
                  : ROOMS_TEXT.boardTotalHint}
              </DiscountFieldHint>
            </DiscountPreviewField>
            <div>
              <TextField
                label={ROOMS_TEXT.fullBoardMealPrice}
                type="number"
                inputMode="numeric"
                min={room.halfBoardMealPrice}
                step={1}
                required
                value={room.fullBoardMealPrice === 0 ? "0" : room.fullBoardMealPrice}
                onChange={(event) => {
                  const raw = event.target.value;
                  onPatch({ fullBoardMealPrice: raw === "" ? 0 : Math.max(0, Math.round(Number(raw))) });
                }}
              />
              {room.boardPricesProblem ? (
                <DiscountFieldError role="alert">{room.boardPricesProblem}</DiscountFieldError>
              ) : (
                <DiscountFieldHint>{ROOMS_TEXT.fullBoardMealHint}</DiscountFieldHint>
              )}
            </div>
            <DiscountPreviewField>
              {ROOMS_TEXT.fullBoardTotal}
              <DiscountPreviewBox>
                <DiscountPreviewInput
                  type="text"
                  readOnly
                  aria-readonly="true"
                  tabIndex={-1}
                  value={room.effectivePrice > 0 ? formatCurrency(room.effectiveFullBoardPrice) : "—"}
                />
                <DiscountPreviewBadge variant="brand" size="xs">
                  {ROOMS_TEXT.fullBoardTotalBadge}
                </DiscountPreviewBadge>
              </DiscountPreviewBox>
              <DiscountFieldHint>
                {room.effectivePrice > 0
                  ? `${formatCurrency(room.effectivePrice)} BB + ${formatCurrency(room.fullBoardMealPrice)} (2 meals)`
                  : ROOMS_TEXT.boardTotalHint}
              </DiscountFieldHint>
            </DiscountPreviewField>
          </RoomFormGrid>
        </RoomFormSection>

        <RoomFormSection>
          <RoomFormSectionTitle>{ROOMS_TEXT.sectionHours}</RoomFormSectionTitle>
          <RoomFormGrid>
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
        </RoomFormSection>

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
