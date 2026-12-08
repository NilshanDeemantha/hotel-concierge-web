import { RoomGallery } from "@/components/admin/RoomGallery";
import { Button } from "@/components/ui/Button";
import { AVAILABILITY_TEXT } from "@/content/admin/availability";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import {
  InactiveBadge,
  RoomAmenityBadge,
  RoomAmenityList,
  RoomCardActions,
  RoomCardFrame,
  RoomCardHeader,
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
            {room.number} · {room.title}
          </RoomCardTitle>
          <RoomCardType>{room.type}</RoomCardType>
        </div>
        <RoomCardPricing>
          {room.price > 0 ? <RoomCardPrice>{ROOMS_TEXT.perNight(room.price)}</RoomCardPrice> : null}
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
