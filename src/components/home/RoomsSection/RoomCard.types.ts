import type { Room } from "@/models/Room";

export type RoomCardProps = {
  room: Room;
  onOpenDetails: (room: Room) => void;
};
