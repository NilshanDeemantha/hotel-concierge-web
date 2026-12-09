"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useChat } from "@/components/chat/ChatContext";
import { Icon } from "@/components/ui/Icon";
import { STAY_PARTY_LIMITS } from "@/constants/domain";
import { ROUTES } from "@/constants/routes";
import { INQUIRY_BAR, ROOMS } from "@/content/home";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import type { RoomType } from "@/types/room";
import { addDays, dateKey, nightsBetween } from "@/utils/calendar";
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
  InquirySelectOption,
  InquirySelectOptionHeader,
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
  value: "" | RoomType;
  title: string;
  tag?: string;
  subtitle: string;
};

const ROOM_OPTIONS: readonly RoomOption[] = [
  { value: "", title: INQUIRY_BAR.anyRoom, subtitle: `Compare all ${ROOMS.length} coastal stay categories` },
  ...ROOMS.map((room) => ({
    value: room.name,
    title: room.name,
    tag: room.category,
    subtitle: `${room.bed} · ${room.occupancy}`,
  })),
];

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

/** Quick stay inquiry bar that composes a structured availability prompt for Xenia. */
export function StayInquiryBar() {
  const router = useRouter();
  const { user, setDraft, openWithPrompt } = useChat();
  const today = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);

  const [customCheckIn, setCustomCheckIn] = useState<string | null>(null);
  const [customCheckOut, setCustomCheckOut] = useState<string | null>(null);
  const [roomType, setRoomType] = useState<"" | RoomType>("");
  const [roomMenuOpen, setRoomMenuOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const roomMenuRef = useRef<HTMLDivElement>(null);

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
  const selectedRoomOption = ROOM_OPTIONS.find((option) => option.value === roomType) ?? ROOM_OPTIONS[0];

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

    const prompt = roomType
      ? `Hi Xenia, could you check availability and LKR rates for a ${roomType} ${datePhrase} for ${party}?`
      : `Hi Xenia, which rooms are available ${datePhrase} for ${party}, and what are the LKR rates?`;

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
              <InquirySelectValue>{selectedRoomOption.title}</InquirySelectValue>
              <InquirySelectChevron name="chevronDown" size={16} strokeWidth={2.2} $open={roomMenuOpen} />
            </InquirySelectTrigger>

            {roomMenuOpen ? (
              <InquirySelectMenu role="listbox" aria-labelledby="inquiry-room-label">
                {ROOM_OPTIONS.map((option) => {
                  const active = option.value === roomType;
                  return (
                    <li key={option.title} role="option" aria-selected={active}>
                      <InquirySelectOption
                        type="button"
                        $active={active}
                        onClick={() => {
                          setRoomType(option.value);
                          setRoomMenuOpen(false);
                        }}
                      >
                        <span>
                          <InquirySelectOptionHeader>
                            <InquirySelectOptionTitle>{option.title}</InquirySelectOptionTitle>
                            {option.tag ? <InquirySelectOptionTag>{option.tag}</InquirySelectOptionTag> : null}
                          </InquirySelectOptionHeader>
                          <InquirySelectOptionSub>{option.subtitle}</InquirySelectOptionSub>
                        </span>
                        {active ? <Icon name="check" size={16} strokeWidth={2.4} /> : null}
                      </InquirySelectOption>
                    </li>
                  );
                })}
              </InquirySelectMenu>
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
