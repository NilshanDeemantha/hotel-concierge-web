import type { RoomCardProps } from "./RoomCard.types";
import { RoomCardDetail, RoomCardFrame, RoomCardTitle, RoomTagBadge, RoomTagList } from "./RoomsSection.styles";

export function RoomCard({ room }: RoomCardProps) {
  return (
    <RoomCardFrame
      image={{ src: room.image, alt: room.alt, sizes: "(min-width: 768px) 33vw, 100vw" }}
      imageClassName="relative h-52"
      bodyClassName="flex flex-1 flex-col p-5"
    >
      <RoomCardTitle>{room.name}</RoomCardTitle>
      <RoomCardDetail>{room.detail}</RoomCardDetail>
      <RoomTagList>
        {room.tags.map((tag) => (
          <li key={tag}>
            <RoomTagBadge variant="outline" size="sm">
              {tag}
            </RoomTagBadge>
          </li>
        ))}
      </RoomTagList>
    </RoomCardFrame>
  );
}
