"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/Badge";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { Icon } from "@/components/ui/Icon";
import { SelectField } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { TextField } from "@/components/ui/TextField";
import { FRONT_DESK_LIMITS } from "@/constants/domain";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { Booking } from "@/models/Booking";
import type {
  AdultGuestRegistration,
  BookingData,
  ChildGuestRegistration,
  GuestIdType,
} from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import {
  AdultCardsStack,
  AdultGuestCard,
  AdultGuestCardHeader,
  AdultGuestCardTitle,
  BannerIcon,
  ChildIndexBadge,
  ChildList,
  ChildRow,
  CompactInput,
  FormGridThree,
  FormGridTwo,
  FrontDeskBackdrop,
  FrontDeskBody,
  FrontDeskCloseBtn,
  FrontDeskDialog,
  FrontDeskFooter,
  FrontDeskHeader,
  FrontDeskHeaderIcon,
  FrontDeskHeaderMain,
  FrontDeskSubtitle,
  FrontDeskTitle,
  InfoBanner,
  ModalPrimaryBtn,
  ModalSecondaryBtn,
  ModalSectionCard,
  ModalSectionHeader,
  ModalSectionTitle,
  PolicyCheckBoxCard,
  SmallPillBtn,
  StaySummaryLeft,
  StaySummaryPrimary,
  StaySummaryRight,
  StaySummarySecondary,
  StaySummaryStrip,
  StaySummaryTotal,
} from "./BookingsTab.styles";

const ID_TYPE_OPTIONS: ReadonlyArray<{ value: GuestIdType; label: string }> = [
  { value: "nic", label: BOOKINGS_TEXT.idTypes.nic },
  { value: "passport", label: BOOKINGS_TEXT.idTypes.passport },
  { value: "driving_license", label: BOOKINGS_TEXT.idTypes.driving_license },
];

function createEmptyAdult(index: number, defaultName = ""): AdultGuestRegistration {
  return {
    id: `adult-${index + 1}`,
    fullName: defaultName,
    idType: "nic",
    idNumber: "",
    nationality: "Sri Lanka",
    passportExpiry: "",
    phone: "",
    email: "",
    address: "",
  };
}

function createEmptyChild(index: number): ChildGuestRegistration {
  return {
    id: `child-${index + 1}`,
    fullName: "",
    ageOrNote: "",
  };
}

function resizeList<T>(current: T[], nextCount: number, createAt: (index: number) => T): T[] {
  if (nextCount <= current.length) return current.slice(0, nextCount);
  const additions = Array.from({ length: nextCount - current.length }, (_, offset) =>
    createAt(current.length + offset),
  );
  return [...current, ...additions];
}

export function CheckInModal({
  booking,
  todayIso,
  onClose,
}: {
  booking: BookingData;
  todayIso: string;
  onClose: () => void;
}) {
  const initialAdults = Math.max(
    1,
    Math.min(FRONT_DESK_LIMITS.maxAdultsCount, booking.adults || 1),
  );
  const initialChildren = Math.max(
    0,
    Math.min(FRONT_DESK_LIMITS.maxChildrenCount, booking.children || 0),
  );

  const [busy, setBusy] = useState(false);
  const [adultsCount, setAdultsCount] = useState(initialAdults);
  const [childrenCount, setChildrenCount] = useState(initialChildren);
  const [adultGuests, setAdultGuests] = useState<AdultGuestRegistration[]>(() =>
    Array.from({ length: initialAdults }, (_, idx) =>
      createEmptyAdult(idx, idx === 0 ? booking.guestName || "" : ""),
    ),
  );
  const [childGuests, setChildGuests] = useState<ChildGuestRegistration[]>(() =>
    Array.from({ length: initialChildren }, (_, idx) => createEmptyChild(idx)),
  );
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [keyCardsIssued, setKeyCardsIssued] = useState(
    Math.min(FRONT_DESK_LIMITS.maxKeyCards, initialAdults),
  );
  const [keyCardsCustomized, setKeyCardsCustomized] = useState(false);
  const [notes, setNotes] = useState("");
  const [policyAccepted, setPolicyAccepted] = useState(false);

  useEscapeKey(true, () => {
    if (!busy) onClose();
  });

  if (typeof document === "undefined") return null;

  const isEarlyArrival = Boolean(todayIso && booking.checkIn && todayIso < booking.checkIn);
  const mealPlanLabel = booking.mealPlan
    ? (BOOKINGS_TEXT.mealPlans[booking.mealPlan] ?? booking.mealPlan)
    : "Bed & Breakfast";
  const roomDisplay = BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType);
  const titleId = `checkin-modal-${booking.id}`;

  function handleAdultsCountChange(raw: string) {
    const next = Math.max(
      1,
      Math.min(FRONT_DESK_LIMITS.maxAdultsCount, Math.round(Number(raw) || 1)),
    );
    setAdultsCount(next);
    setAdultGuests((prev) => resizeList(prev, next, (idx) => createEmptyAdult(idx)));
    if (!keyCardsCustomized) {
      setKeyCardsIssued(Math.min(FRONT_DESK_LIMITS.maxKeyCards, next));
    }
  }

  function handleChildrenCountChange(raw: string) {
    const next = Math.max(
      0,
      Math.min(FRONT_DESK_LIMITS.maxChildrenCount, Math.round(Number(raw) || 0)),
    );
    setChildrenCount(next);
    setChildGuests((prev) => resizeList(prev, next, (idx) => createEmptyChild(idx)));
  }

  function patchAdult(index: number, patch: Partial<AdultGuestRegistration>) {
    setAdultGuests((prev) =>
      prev.map((adult, idx) => (idx === index ? { ...adult, ...patch } : adult)),
    );
  }

  function handleAdultIdTypeChange(index: number, nextType: GuestIdType) {
    setAdultGuests((prev) =>
      prev.map((adult, idx) => {
        if (idx !== index) return adult;
        let nextNationality = adult.nationality;
        if (nextType === "passport" && adult.nationality === "Sri Lanka") {
          nextNationality = "";
        } else if (nextType === "nic" && !adult.nationality.trim()) {
          nextNationality = "Sri Lanka";
        }
        return {
          ...adult,
          idType: nextType,
          nationality: nextNationality,
          passportExpiry: nextType === "passport" ? adult.passportExpiry : "",
        };
      }),
    );
  }

  function copyPrimaryContactTo(index: number) {
    const primary = adultGuests[0];
    if (!primary || index === 0) return;
    patchAdult(index, {
      phone: primary.phone,
      address: primary.address,
      nationality: adultGuests[index]?.nationality.trim()
        ? adultGuests[index].nationality
        : primary.nationality,
    });
  }

  function patchChild(index: number, patch: Partial<ChildGuestRegistration>) {
    setChildGuests((prev) =>
      prev.map((child, idx) => (idx === index ? { ...child, ...patch } : child)),
    );
  }

  async function handleSubmit() {
    if (busy) return;
    setBusy(true);
    try {
      const primary = adultGuests[0];
      await Booking.checkIn(booking.id, {
        primaryGuestName: primary.fullName,
        idType: primary.idType,
        idNumber: primary.idNumber,
        nationality: primary.nationality,
        passportExpiry: primary.idType === "passport" ? primary.passportExpiry : "",
        phone: primary.phone,
        email: primary.email,
        address: primary.address,
        vehicleNumber,
        adultsCount,
        childrenCount,
        adultGuests,
        childGuests,
        keyCardsIssued,
        notes,
        policyAccepted,
      });
      toast.success(BOOKINGS_TEXT.checkInSuccessToast(booking.reference, booking.roomNumber));
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not complete check-in. Please verify all fields."));
    } finally {
      setBusy(false);
    }
  }

  return createPortal(
    <FrontDeskBackdrop
      role="presentation"
      onClick={(event) => {
        if (!busy && event.target === event.currentTarget) onClose();
      }}
    >
      <FrontDeskDialog role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <FrontDeskHeader>
          <FrontDeskHeaderMain>
            <FrontDeskHeaderIcon $tone="brand" aria-hidden="true">
              <Icon name="idCard" size={21} strokeWidth={2} />
            </FrontDeskHeaderIcon>
            <div>
              <FrontDeskTitle id={titleId}>{BOOKINGS_TEXT.checkInModalTitle(booking.reference)}</FrontDeskTitle>
              <FrontDeskSubtitle>{BOOKINGS_TEXT.checkInModalSubtitle}</FrontDeskSubtitle>
            </div>
          </FrontDeskHeaderMain>
          <FrontDeskCloseBtn
            type="button"
            aria-label={BOOKINGS_TEXT.closeButton}
            disabled={busy}
            onClick={onClose}
          >
            <Icon name="close" size={16} strokeWidth={2.3} />
          </FrontDeskCloseBtn>
        </FrontDeskHeader>

        <FrontDeskBody>
          <StaySummaryStrip>
            <StaySummaryLeft>
              <StaySummaryPrimary>
                {roomDisplay} · {mealPlanLabel}
              </StaySummaryPrimary>
              <StaySummarySecondary>
                {BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)} ·{" "}
                {BOOKINGS_TEXT.party(booking.adults || 1, booking.children || 0)}
              </StaySummarySecondary>
            </StaySummaryLeft>
            <StaySummaryRight>
              <Badge variant="ok" size="xs">
                {BOOKINGS_TEXT.packagePaidBadge}
              </Badge>
              <StaySummaryTotal>{BOOKINGS_TEXT.total(booking.totalLKR)}</StaySummaryTotal>
            </StaySummaryRight>
          </StaySummaryStrip>

          <InfoBanner $tone="ok">
            <BannerIcon name="shield" size={16} strokeWidth={2.1} />
            <span>{BOOKINGS_TEXT.noAdvanceNotice}</span>
          </InfoBanner>

          {isEarlyArrival ? (
            <InfoBanner $tone="warning">
              <BannerIcon name="clock" size={16} strokeWidth={2.1} />
              <span>{BOOKINGS_TEXT.earlyArrivalBanner(booking.checkIn)}</span>
            </InfoBanner>
          ) : null}

          {/* Party Headcount */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="users" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionPartyHeadcount}</span>
              </ModalSectionTitle>
              <Badge variant="brand" size="xs">
                {BOOKINGS_TEXT.party(adultsCount, childrenCount)}
              </Badge>
            </ModalSectionHeader>

            <FormGridTwo>
              <TextField
                type="number"
                label={BOOKINGS_TEXT.fieldAdults}
                min={1}
                max={FRONT_DESK_LIMITS.maxAdultsCount}
                value={adultsCount}
                onChange={(e) => handleAdultsCountChange(e.target.value)}
              />
              <TextField
                type="number"
                label={BOOKINGS_TEXT.fieldChildren}
                min={0}
                max={FRONT_DESK_LIMITS.maxChildrenCount}
                value={childrenCount}
                onChange={(e) => handleChildrenCountChange(e.target.value)}
              />
            </FormGridTwo>
          </ModalSectionCard>

          {/* One Full NIC / Passport Registration Card per Adult (based on adultsCount) */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="idCard" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionAdultGuests(adultsCount)}</span>
              </ModalSectionTitle>
            </ModalSectionHeader>

            <AdultCardsStack>
              {adultGuests.map((adult, index) => (
                <AdultGuestCard key={adult.id}>
                  <AdultGuestCardHeader>
                    <AdultGuestCardTitle>
                      <Icon name="user" size={15} strokeWidth={2.2} />
                      <span>{BOOKINGS_TEXT.adultCardTitle(index)}</span>
                    </AdultGuestCardTitle>
                    {index === 0 ? (
                      <Badge variant="brand" size="xs">
                        Lead Guest
                      </Badge>
                    ) : (
                      <SmallPillBtn type="button" onClick={() => copyPrimaryContactTo(index)}>
                        <Icon name="copy" size={12} strokeWidth={2.2} />
                        <span>{BOOKINGS_TEXT.copyPrimaryContactAction}</span>
                      </SmallPillBtn>
                    )}
                  </AdultGuestCardHeader>

                  <FormGridTwo>
                    <TextField
                      label={BOOKINGS_TEXT.fieldFullName}
                      value={adult.fullName}
                      maxLength={FRONT_DESK_LIMITS.maxPrimaryNameChars}
                      required
                      onChange={(e) => patchAdult(index, { fullName: e.target.value })}
                    />
                    <SelectField
                      label={BOOKINGS_TEXT.fieldIdType}
                      value={adult.idType}
                      options={ID_TYPE_OPTIONS}
                      onChange={(nextType) => handleAdultIdTypeChange(index, nextType)}
                    />
                  </FormGridTwo>

                  <FormGridThree>
                    <TextField
                      label={BOOKINGS_TEXT.fieldIdNumber}
                      value={adult.idNumber}
                      placeholder={adult.idType === "passport" ? "e.g. N1234567" : "e.g. 199512345678"}
                      maxLength={FRONT_DESK_LIMITS.maxIdNumberChars}
                      required
                      onChange={(e) => patchAdult(index, { idNumber: e.target.value })}
                    />
                    <TextField
                      label={BOOKINGS_TEXT.fieldNationality}
                      value={adult.nationality}
                      placeholder="e.g. Sri Lanka, United Kingdom"
                      maxLength={FRONT_DESK_LIMITS.maxNationalityChars}
                      required
                      onChange={(e) => patchAdult(index, { nationality: e.target.value })}
                    />
                    {adult.idType === "passport" ? (
                      <TextField
                        type="date"
                        label={BOOKINGS_TEXT.fieldPassportExpiry}
                        value={adult.passportExpiry}
                        min={todayIso || undefined}
                        required
                        onChange={(e) => patchAdult(index, { passportExpiry: e.target.value })}
                      />
                    ) : (
                      <TextField
                        type="tel"
                        label={BOOKINGS_TEXT.fieldPhone}
                        value={adult.phone}
                        placeholder="+94 77 123 4567"
                        maxLength={FRONT_DESK_LIMITS.maxPhoneChars}
                        required
                        onChange={(e) => patchAdult(index, { phone: e.target.value })}
                      />
                    )}
                  </FormGridThree>

                  <FormGridTwo>
                    {adult.idType === "passport" ? (
                      <TextField
                        type="tel"
                        label={BOOKINGS_TEXT.fieldPhone}
                        value={adult.phone}
                        placeholder="+94 77 123 4567"
                        maxLength={FRONT_DESK_LIMITS.maxPhoneChars}
                        required
                        onChange={(e) => patchAdult(index, { phone: e.target.value })}
                      />
                    ) : null}
                    <TextField
                      type="email"
                      label={BOOKINGS_TEXT.fieldEmail}
                      value={adult.email}
                      placeholder="guest@example.com"
                      maxLength={FRONT_DESK_LIMITS.maxEmailChars}
                      onChange={(e) => patchAdult(index, { email: e.target.value })}
                    />
                    <TextField
                      label={BOOKINGS_TEXT.fieldAddress}
                      value={adult.address}
                      placeholder="Street, city, country"
                      maxLength={FRONT_DESK_LIMITS.maxAddressChars}
                      onChange={(e) => patchAdult(index, { address: e.target.value })}
                    />
                  </FormGridTwo>
                </AdultGuestCard>
              ))}
            </AdultCardsStack>
          </ModalSectionCard>

          {/* Optional Children Cards when childrenCount > 0 */}
          {childrenCount > 0 ? (
            <ModalSectionCard>
              <ModalSectionHeader>
                <ModalSectionTitle>
                  <Icon name="users" size={15} strokeWidth={2.2} />
                  <span>{BOOKINGS_TEXT.sectionChildrenGuests(childrenCount)}</span>
                </ModalSectionTitle>
              </ModalSectionHeader>
              <ChildList>
                {childGuests.map((child, idx) => (
                  <ChildRow key={child.id}>
                    <ChildIndexBadge>Child {idx + 1}</ChildIndexBadge>
                    <CompactInput
                      type="text"
                      value={child.fullName}
                      placeholder={BOOKINGS_TEXT.childCardLabel(idx)}
                      maxLength={FRONT_DESK_LIMITS.maxPrimaryNameChars}
                      onChange={(e) => patchChild(idx, { fullName: e.target.value })}
                    />
                    <CompactInput
                      type="text"
                      value={child.ageOrNote}
                      placeholder={BOOKINGS_TEXT.childAgePlaceholder}
                      maxLength={40}
                      onChange={(e) => patchChild(idx, { ageOrNote: e.target.value })}
                    />
                  </ChildRow>
                ))}
              </ChildList>
            </ModalSectionCard>
          ) : null}

          {/* Key Cards (based on adultsCount) & Arrival Details */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="key" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionArrivalAndKeys}</span>
              </ModalSectionTitle>
            </ModalSectionHeader>

            <FormGridTwo>
              <TextField
                type="number"
                label={BOOKINGS_TEXT.fieldKeyCards}
                hint={BOOKINGS_TEXT.keyCardsBasedOnAdultsHint(adultsCount)}
                min={FRONT_DESK_LIMITS.minKeyCards}
                max={FRONT_DESK_LIMITS.maxKeyCards}
                value={keyCardsIssued}
                onChange={(e) => {
                  setKeyCardsCustomized(true);
                  setKeyCardsIssued(
                    Math.max(
                      FRONT_DESK_LIMITS.minKeyCards,
                      Math.min(FRONT_DESK_LIMITS.maxKeyCards, Number(e.target.value) || 1),
                    ),
                  );
                }}
              />
              <TextField
                label={BOOKINGS_TEXT.fieldVehicle}
                value={vehicleNumber}
                placeholder="e.g. WP CAB-1234"
                maxLength={FRONT_DESK_LIMITS.maxVehicleNumberChars}
                onChange={(e) => setVehicleNumber(e.target.value)}
              />
            </FormGridTwo>

            <TextareaField
              label={BOOKINGS_TEXT.fieldNotes}
              value={notes}
              placeholder="Room preferences, extra pillows, dietary reminders, arrival remarks…"
              maxLength={FRONT_DESK_LIMITS.maxNotesChars}
              onChange={(e) => setNotes(e.target.value)}
            />
          </ModalSectionCard>

          <PolicyCheckBoxCard>
            <CheckboxField
              label={BOOKINGS_TEXT.policyCheckboxLabel}
              checked={policyAccepted}
              onChange={setPolicyAccepted}
              bold
            />
          </PolicyCheckBoxCard>
        </FrontDeskBody>

        <FrontDeskFooter>
          <ModalSecondaryBtn type="button" disabled={busy} onClick={onClose}>
            {BOOKINGS_TEXT.closeButton}
          </ModalSecondaryBtn>
          <ModalPrimaryBtn
            type="button"
            $tone="brand"
            disabled={busy || !policyAccepted}
            onClick={() => void handleSubmit()}
          >
            <Icon name="key" size={16} strokeWidth={2.2} />
            <span>{busy ? BOOKINGS_TEXT.checkingInButton : BOOKINGS_TEXT.confirmCheckInButton}</span>
          </ModalPrimaryBtn>
        </FrontDeskFooter>
      </FrontDeskDialog>
    </FrontDeskBackdrop>,
    document.body,
  );
}
