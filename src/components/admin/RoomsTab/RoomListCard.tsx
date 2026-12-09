import { RoomGallery } from "@/components/admin/RoomGallery";
import { Button } from "@/components/ui/Button";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { formatCurrency } from "@/utils/format";
import {
  InactiveBadge,
  RoomAmenityBadge,
  RoomAmenityList,
  RoomCardActions,
  RoomCardBoardRates,
  RoomCardDiscountBadge,
  RoomCardFrame,
  RoomCardHeader,
  RoomCardOldPrice,
  RoomCardOldPriceRow,
  RoomCardPrice,
  RoomCardPricing,
  RoomCardTimes,
  RoomCardTitle,
  RoomCardType,
  RoomNoticeBox,
} from "./RoomsTab.styles";
import type { RoomListCardProps } from "./RoomsTab.types";

export function RoomListCard({ room, onEdit, onOpenAvailability }: RoomListCardProps) {
  return (
    <RoomCardFrame as="li" variant="compactCard">
      <RoomGallery photos={room.photos} />

      <RoomCardHeader>
        <div>
          <RoomCardTitle>
            {room.name && room.name.trim().toLowerCase() !== room.displayNumber.toLowerCase()
              ? `${room.displayNumber} · ${room.name}`
              : room.displayNumber}
          </RoomCardTitle>
          <RoomCardType>{room.type}</RoomCardType>
          <GuestCapacity maxGuests={room.maxGuests} size={13} className="mt-1 text-xs font-medium text-ink" />
        </div>
        <RoomCardPricing>
          {room.hasDiscount ? (
            <>
              <RoomCardOldPriceRow>
                <RoomCardOldPrice>{formatCurrency(room.price)}</RoomCardOldPrice>
                <RoomCardDiscountBadge variant="accent" size="xs">
                  {ROOMS_TEXT.discountBadge(room.discountPercent)}
                </RoomCardDiscountBadge>
              </RoomCardOldPriceRow>
              <RoomCardPrice>{ROOMS_TEXT.perNight(room.discountedPrice)}</RoomCardPrice>
            </>
          ) : room.price > 0 ? (
            <RoomCardPrice>{ROOMS_TEXT.perNight(room.price)}</RoomCardPrice>
          ) : null}
          {room.hasHalfBoard || room.hasFullBoard ? (
            <RoomCardBoardRates>
              {room.hasHalfBoard ? `HB ${formatCurrency(room.effectiveHalfBoardPrice)}` : null}
              {room.hasHalfBoard && room.hasFullBoard ? " · " : null}
              {room.hasFullBoard ? `FB ${formatCurrency(room.effectiveFullBoardPrice)}` : null}
            </RoomCardBoardRates>
          ) : null}
          {!room.active ? (
            <InactiveBadge variant="neutral" size="sm">
              {ROOMS_TEXT.inactive}
            </InactiveBadge>
          ) : null}
        </RoomCardPricing>
      </RoomCardHeader>

      <RoomCardTimes>{ROOMS_TEXT.checkInOut(room.checkIn, room.checkOut)}</RoomCardTimes>

      {room.amenities.length > 0 ? (
        <RoomAmenityList>
          {room.amenities.map((amenity) => (
            <li key={amenity}>
              <RoomAmenityBadge variant="brand" size="sm">
                {amenity}
              </RoomAmenityBadge>
            </li>
          ))}
        </RoomAmenityList>
      ) : null}

      {room.notice ? <RoomNoticeBox>{room.notice}</RoomNoticeBox> : null}

      <RoomCardActions>
        <Button variant="outline" size="sm" onClick={() => onEdit(room)}>
          {ROOMS_TEXT.edit}
        </Button>
        <Button variant="outline" size="sm" onClick={() => onOpenAvailability(room)}>
          {AVAILABILITY_TEXT.open}
        </Button>
      </RoomCardActions>
    </RoomCardFrame>
  );
}
