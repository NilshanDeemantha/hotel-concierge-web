import type { ChangeEvent } from "react";
import type { Room } from "@/models/Room";
import type { Amenity, RoomData } from "@/types/room";

export type RoomAmenitiesFieldProps = {
  room: Room;
  onToggle: (amenity: Amenity, enabled: boolean) => void;
};

export type RoomPhotosFieldProps = {
  room: Room;
  uploadingCount: number;
  onAddPhotos: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: (url: string) => void;
};

export type RoomFormProps = {
  room: Room;
  isExisting: boolean;
  saving: boolean;
  uploadingCount: number;
  onPatch: (change: Partial<RoomData>) => void;
  onToggleAmenity: (amenity: Amenity, enabled: boolean) => void;
  onAddPhotos: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: (url: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export type RoomListCardProps = {
  room: Room;
  onEdit: (room: Room) => void;
  onOpenAvailability: (room: Room) => void;
};
