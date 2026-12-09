import type { RoomShowcaseItem } from "@/content/home";

export type Room = RoomShowcaseItem;
export type RoomCardProps = {
  room: RoomShowcaseItem;
  onOpenDetails: (room: RoomShowcaseItem) => void;
};
