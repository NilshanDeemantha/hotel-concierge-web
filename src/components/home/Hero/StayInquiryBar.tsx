"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useChat } from "@/components/chat/ChatContext";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { Icon } from "@/components/ui/Icon";
import { STAY_PARTY_LIMITS } from "@/constants/domain";
import { ROUTES } from "@/constants/routes";
import { INQUIRY_BAR } from "@/content/home";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { usePublicRooms } from "@/hooks/usePublicRooms";
import { addDays, dateKey, nightsBetween } from "@/utils/calendar";
import { formatCurrency } from "@/utils/format";
import {
  InquiryCard,
  InquiryField,
  InquiryGrid,
  InquiryGuestsRow,
  InquiryHeader,
  InquiryHeading,
  InquiryHint,
  InquiryInput,
  InquirySelectChevron,
  InquirySelectField,
  InquirySelectLabel,
  InquirySelectMenu,
  InquirySelectMenuPositioner,
  InquirySelectMenuSurface,
  InquirySelectOption,
  InquirySelectOptionDiscount,
  InquirySelectOptionHeader,
  InquirySelectOptionNewPrice,
  InquirySelectOptionOldPrice,
  InquirySelectOptionSub,
  InquirySelectOptionTag,
  InquirySelectOptionTitle,
  InquirySelectTrigger,
  InquirySelectValue,
  InquirySelectWrap,
  InquiryStepperButton,
  InquiryStepperControl,
  InquiryStepperGroup,
  InquiryStepperLabel,
  InquiryStepperValue,
  InquirySubmitButton,
  InquirySummaryPill,
} from "./Hero.styles";

const subscribeNoop = () => () => {};
const getClientToday = () => dateKey(new Date());
const getServerToday = () => "";

type RoomOption = {
  value: string;
  title: string;
  tag?: string;
  capacityLabel?: string;
  maxGuests?: number;
  subtitle?: string;
  effectivePrice?: number;
  originalPrice?: number;
  discountPercent?: number;
  promptLabel?: string;
};

function formatPartyText(adults: number, children: number): string {
  const adultPart = `${adults} ${adults === 1 ? "adult" : "adults"}`;
  if (children === 0) return `${adultPart} and no children`;
  const childPart = `${children} ${children === 1 ? "child" : "children"}`;
  return `${adultPart} and ${childPart}`;
}

function formatSummaryChip(nights: number, adults: number, children: number): string {
  const nightPart = nights > 0 ? `${nights} ${nights === 1 ? "night" : "nights"} · ` : "";
  const adultPart = `${adults} ${adults === 1 ? "adult" : "adults"}`;
  const childPart = children > 0 ? `, ${children} ${children === 1 ? "child" : "children"}` : "";
  return `${nightPart}${adultPart}${childPart}`;
}

/** Quick stay inquiry bar backed by live Firestore rooms that composes a structured prompt for Xenia. */
export function StayInquiryBar() {
  const router = useRouter();
  const { user, setDraft, openWithPrompt } = useChat();
  const { rooms } = usePublicRooms();
  const today = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);

  const [customCheckIn, setCustomCheckIn] = useState<string | null>(null);
  const [customCheckOut, setCustomCheckOut] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [roomMenuOpen, setRoomMenuOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const roomMenuRef = useRef<HTMLDivElement>(null);

  const roomOptions = useMemo<readonly RoomOption[]>(
    () => [
      {
        value: "",
        title: INQUIRY_BAR.anyRoom,
        subtitle:
          rooms.length > 0
            ? `Compare all ${rooms.length} live rooms & rates`
            : "Check all available coastal rooms",
      },
      ...rooms.map((room) => ({
        value: room.id,
        title: room.displayNumber,
        tag: room.type,
        capacityLabel: room.capacityLabel,
        maxGuests: room.maxGuests,
        effectivePrice: room.effectivePrice,
        originalPrice: room.hasDiscount ? room.price : undefined,
        discountPercent: room.hasDiscount ? room.discountPercent : undefined,
        subtitle: room.price > 0 ? undefined : room.type,
        promptLabel: `${room.displayNumber} (${room.type})`,
      })),
    ],
    [rooms],
  );

  useEscapeKey(roomMenuOpen, () => setRoomMenuOpen(false));

  useEffect(() => {
    if (!roomMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (roomMenuRef.current && !roomMenuRef.current.contains(event.target as Node)) {
        setRoomMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [roomMenuOpen]);

  const checkIn = customCheckIn ?? (today ? addDays(today, 1) : "");
  const checkOut = customCheckOut ?? (today ? addDays(today, 3) : "");
  const minCheckOut = checkIn ? addDays(checkIn, 1) : today || undefined;
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut, STAY_PARTY_LIMITS.maxNights + 1).length : 0;
  const totalGuests = adults + children;
  const selectedRoomOption = roomOptions.find((option) => option.value === selectedRoomId) ?? roomOptions[0];

  function handleCheckInChange(nextIn: string) {
    setCustomCheckIn(nextIn);
    if (nextIn && (!checkOut || checkOut <= nextIn)) {
      setCustomCheckOut(addDays(nextIn, 2));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const party = formatPartyText(adults, children);
    const datePhrase =
      checkIn && checkOut
        ? `from ${checkIn} to ${checkOut}${nights > 0 ? ` (${nights} ${nights === 1 ? "night" : "nights"})` : ""}`
        : "for my upcoming stay";

    const prompt = selectedRoomOption.promptLabel
      ? `Hi Xenia, could you check availability and LKR rates (Bed & Breakfast, Half Board, and Full Board) for ${selectedRoomOption.promptLabel} ${datePhrase} for ${party}?`
      : `Hi Xenia, which rooms are available ${datePhrase} for ${party}, and what are the LKR rates for Bed & Breakfast, Half Board, and Full Board?`;

    if (user) {
      openWithPrompt(prompt);
    } else {
      setDraft(prompt);
      router.push(ROUTES.login);
    }
  }

  return (
    <InquiryCard onSubmit={handleSubmit} aria-label={INQUIRY_BAR.title}>
      <InquiryHeader>
        <InquiryHeading>
          <Icon name="sparkles" size={16} strokeWidth={2} />
          {INQUIRY_BAR.title}
        </InquiryHeading>
        <InquirySummaryPill>{formatSummaryChip(nights, adults, children)}</InquirySummaryPill>
      </InquiryHeader>

      <InquiryGrid>
        <InquiryField>
          {INQUIRY_BAR.checkInLabel}
          <InquiryInput
            type="date"
            value={checkIn}
            min={today || undefined}
            onChange={(event) => handleCheckInChange(event.target.value)}
            required
          />
        </InquiryField>

        <InquiryField>
          {INQUIRY_BAR.checkOutLabel}
          <InquiryInput
            type="date"
            value={checkOut}
            min={minCheckOut}
            onChange={(event) => setCustomCheckOut(event.target.value)}
            required
          />
        </InquiryField>

        <InquirySelectField>
          <InquirySelectLabel id="inquiry-room-label">{INQUIRY_BAR.roomLabel}</InquirySelectLabel>
          <InquirySelectWrap ref={roomMenuRef}>
            <InquirySelectTrigger
              type="button"
              aria-labelledby="inquiry-room-label"
              aria-haspopup="listbox"
              aria-expanded={roomMenuOpen}
              $open={roomMenuOpen}
              onClick={() => setRoomMenuOpen((open) => !open)}
            >
              <InquirySelectValue>
                {selectedRoomOption.tag ? `${selectedRoomOption.title} · ${selectedRoomOption.tag}` : selectedRoomOption.title}
              </InquirySelectValue>
              <InquirySelectChevron name="chevronDown" size={16} strokeWidth={2.2} $open={roomMenuOpen} />
            </InquirySelectTrigger>

            {roomMenuOpen ? (
              <InquirySelectMenuPositioner>
                <InquirySelectMenuSurface>
                  <InquirySelectMenu role="listbox" aria-labelledby="inquiry-room-label">
                    {roomOptions.map((option) => {
                      const active = option.value === selectedRoomId;
                      const exceedsCapacity = Boolean(option.maxGuests && totalGuests > option.maxGuests);
                      return (
                        <li key={option.value || "any"} role="option" aria-selected={active}>
                          <InquirySelectOption
                            type="button"
                            $active={active}
                            onClick={() => {
                              setSelectedRoomId(option.value);
                              setRoomMenuOpen(false);
                            }}
                          >
                            <span>
                              <InquirySelectOptionHeader>
                                <InquirySelectOptionTitle>{option.title}</InquirySelectOptionTitle>
                                {option.tag ? <InquirySelectOptionTag>{option.tag}</InquirySelectOptionTag> : null}
                                {option.maxGuests ? (
                                  <InquirySelectOptionTag>
                                    <GuestCapacity
                                      maxGuests={option.maxGuests}
                                      size={11}
                                      compact
                                      className={exceedsCapacity ? "text-danger-ink" : undefined}
                                    />
                                  </InquirySelectOptionTag>
                                ) : null}
                              </InquirySelectOptionHeader>
                              <InquirySelectOptionSub>
                                {option.effectivePrice ? (
                                  <>
                                    <InquirySelectOptionNewPrice>
                                      {formatCurrency(option.effectivePrice)} / night
                                    </InquirySelectOptionNewPrice>
                                    {option.originalPrice ? (
                                      <InquirySelectOptionOldPrice>
                                        {formatCurrency(option.originalPrice)}
                                      </InquirySelectOptionOldPrice>
                                    ) : null}
                                    {option.discountPercent ? (
                                      <InquirySelectOptionDiscount>
                                        {option.discountPercent}% OFF
                                      </InquirySelectOptionDiscount>
                                    ) : null}
                                  </>
                                ) : (
                                  option.subtitle
                                )}
                              </InquirySelectOptionSub>
                            </span>
                            {active ? <Icon name="check" size={16} strokeWidth={2.4} /> : null}
                          </InquirySelectOption>
                        </li>
                      );
                    })}
                  </InquirySelectMenu>
                </InquirySelectMenuSurface>
              </InquirySelectMenuPositioner>
            ) : null}
          </InquirySelectWrap>
        </InquirySelectField>

        <InquiryGuestsRow>
          <InquiryStepperGroup>
            <InquiryStepperLabel>{INQUIRY_BAR.adultsLabel}</InquiryStepperLabel>
            <InquiryStepperControl>
              <InquiryStepperButton
                type="button"
                aria-label={`Decrease ${INQUIRY_BAR.adultsLabel}`}
                disabled={adults <= STAY_PARTY_LIMITS.minAdults}
                onClick={() => setAdults((count) => Math.max(STAY_PARTY_LIMITS.minAdults, count - 1))}
              >
                −
              </InquiryStepperButton>
              <InquiryStepperValue aria-live="polite">{adults}</InquiryStepperValue>
              <InquiryStepperButton
                type="button"
                aria-label={`Increase ${INQUIRY_BAR.adultsLabel}`}
                disabled={adults >= STAY_PARTY_LIMITS.maxAdults}
                onClick={() => setAdults((count) => Math.min(STAY_PARTY_LIMITS.maxAdults, count + 1))}
              >
                +
              </InquiryStepperButton>
            </InquiryStepperControl>
          </InquiryStepperGroup>

          <InquiryStepperGroup>
            <InquiryStepperLabel>{INQUIRY_BAR.childrenLabel}</InquiryStepperLabel>
            <InquiryStepperControl>
              <InquiryStepperButton
                type="button"
                aria-label={`Decrease ${INQUIRY_BAR.childrenLabel}`}
                disabled={children <= STAY_PARTY_LIMITS.minChildren}
                onClick={() => setChildren((count) => Math.max(STAY_PARTY_LIMITS.minChildren, count - 1))}
              >
                −
              </InquiryStepperButton>
              <InquiryStepperValue aria-live="polite">{children}</InquiryStepperValue>
              <InquiryStepperButton
                type="button"
                aria-label={`Increase ${INQUIRY_BAR.childrenLabel}`}
                disabled={children >= STAY_PARTY_LIMITS.maxChildren}
                onClick={() => setChildren((count) => Math.min(STAY_PARTY_LIMITS.maxChildren, count + 1))}
              >
                +
              </InquiryStepperButton>
            </InquiryStepperControl>
          </InquiryStepperGroup>
        </InquiryGuestsRow>

        <InquirySubmitButton type="submit">
          <Icon name="chat" size={18} strokeWidth={2} />
          {INQUIRY_BAR.submitCta}
        </InquirySubmitButton>
      </InquiryGrid>

      <InquiryHint>{INQUIRY_BAR.hint}</InquiryHint>
    </InquiryCard>
  );
}
