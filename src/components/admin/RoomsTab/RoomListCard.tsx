"use client";

import { useState } from "react";
import { RoomGallery } from "@/components/admin/RoomGallery";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { Icon } from "@/components/ui/Icon";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { formatCurrency } from "@/utils/format";
import { getRoomHighlights } from "@/utils/room-display";
import {
  AmenitiesToggleButton,
  RoomAmenityBadge,
  RoomAmenityList,
  RoomAvailabilityButton,
  RoomCardActions,
  RoomCardBoardItem,
  RoomCardBoardLabel,
  RoomCardBoardStrip,
  RoomCardBoardValue,
  RoomCardDiscountBadge,
  RoomCardEyebrow,
  RoomCardFrame,
  RoomCardHeader,
  RoomCardIdentity,
  RoomCardMetaRow,
  RoomCardOldPrice,
  RoomCardOldPriceRow,
  RoomCardPrice,
  RoomCardPriceBox,
  RoomCardTimes,
  RoomCardTitle,
  RoomEditButton,
  RoomNoticeBox,
  StatusPill,
} from "./RoomsTab.styles";
import type { RoomListCardProps } from "./RoomsTab.types";

const PREVIEW_AMENITIES_COUNT = 5;

export function RoomListCard({ room, onEdit, onOpenAvailability }: RoomListCardProps) {
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const displayedAmenities = showAllAmenities
    ? room.amenities
    : getRoomHighlights(room, PREVIEW_AMENITIES_COUNT);
  const hiddenCount = Math.max(0, room.amenities.length - PREVIEW_AMENITIES_COUNT);

  return (
    <RoomCardFrame>
      <div className="relative z-10">
        <RoomGallery photos={room.photos} />
      </div>

      <RoomCardHeader>
        <RoomCardIdentity>
          <RoomCardEyebrow>{room.type}</RoomCardEyebrow>
          <RoomCardTitle>
            {room.name && room.name.trim().toLowerCase() !== room.displayNumber.toLowerCase()
              ? `${room.displayNumber} · ${room.name}`
              : room.displayNumber}
          </RoomCardTitle>
        </RoomCardIdentity>
        <StatusPill variant={room.active ? "brand" : "muted"} size="xs">
          {room.active ? ROOMS_TEXT.filters.active : ROOMS_TEXT.inactive}
        </StatusPill>
      </RoomCardHeader>

      <RoomCardMetaRow>
        <GuestCapacity maxGuests={room.maxGuests} size={13} />
        <RoomCardTimes>
          <Icon name="clock" size={13} strokeWidth={2} className="text-brand" />
          <span>
            {room.checkIn} – {room.checkOut}
          </span>
        </RoomCardTimes>
      </RoomCardMetaRow>

      {room.price > 0 ? (
        <RoomCardPriceBox>
          {room.hasDiscount ? (
            <RoomCardOldPriceRow>
              <RoomCardOldPrice>{formatCurrency(room.price)}</RoomCardOldPrice>
              <RoomCardDiscountBadge variant="accent" size="xs">
                {ROOMS_TEXT.discountBadge(room.discountPercent)}
              </RoomCardDiscountBadge>
            </RoomCardOldPriceRow>
          ) : null}
          <RoomCardPrice>{ROOMS_TEXT.perNight(room.effectivePrice)}</RoomCardPrice>
          {room.hasHalfBoard || room.hasFullBoard ? (
            <RoomCardBoardStrip>
              {room.hasHalfBoard ? (
                <RoomCardBoardItem>
                  <RoomCardBoardLabel>Half Board (+1 meal)</RoomCardBoardLabel>
                  <RoomCardBoardValue>{formatCurrency(room.effectiveHalfBoardPrice)}</RoomCardBoardValue>
                </RoomCardBoardItem>
              ) : null}
              {room.hasFullBoard ? (
                <RoomCardBoardItem>
                  <RoomCardBoardLabel>Full Board (+2 meals)</RoomCardBoardLabel>
                  <RoomCardBoardValue>{formatCurrency(room.effectiveFullBoardPrice)}</RoomCardBoardValue>
                </RoomCardBoardItem>
              ) : null}
            </RoomCardBoardStrip>
          ) : null}
        </RoomCardPriceBox>
      ) : null}

      {displayedAmenities.length > 0 ? (
        <RoomAmenityList>
          {displayedAmenities.map((amenity) => (
            <li key={amenity}>
              <RoomAmenityBadge variant="outline" size="xs">
                {amenity}
              </RoomAmenityBadge>
            </li>
          ))}
          {hiddenCount > 0 ? (
            <li>
              <AmenitiesToggleButton
                type="button"
                aria-expanded={showAllAmenities}
                onClick={() => setShowAllAmenities((prev) => !prev)}
              >
                {showAllAmenities ? ROOMS_TEXT.showFewerAmenities : ROOMS_TEXT.showMoreAmenities(hiddenCount)}
              </AmenitiesToggleButton>
            </li>
          ) : null}
        </RoomAmenityList>
      ) : null}

      {room.notice ? <RoomNoticeBox>{room.notice}</RoomNoticeBox> : null}

      <RoomCardActions>
        <RoomEditButton type="button" onClick={() => onEdit(room)}>
          {ROOMS_TEXT.edit}
        </RoomEditButton>
        <RoomAvailabilityButton type="button" onClick={() => onOpenAvailability(room)}>
          <Icon name="calendarCheck" size={14} strokeWidth={2} />
          <span>{AVAILABILITY_TEXT.open}</span>
        </RoomAvailabilityButton>
      </RoomCardActions>
    </RoomCardFrame>
  );
}
