import type { AMENITIES, ROOM_TYPES } from "@/constants/domain";

export type RoomType = (typeof ROOM_TYPES)[number];
export type Amenity = (typeof AMENITIES)[number];

export type RoomData = {
  id: string;
  number: string;
  name: string;
  type: RoomType;
  amenities: Amenity[];
  price: number;
  discountPercent: number;
  discountedPrice: number;
  halfBoardMealPrice: number;
  fullBoardMealPrice: number;
  halfBoardPrice: number;
  fullBoardPrice: number;
  maxGuests: number;
  checkIn: string;
  checkOut: string;
  notice: string;
  photos: string[];
  active: boolean;
};

export type RoomPhotoErrorCode = "notAnImage" | "tooBig" | "tooMany";

export type RoomValidationErrorCode =
  | "badNumber"
  | "badName"
  | "badPrice"
  | "badDiscount"
  | "badHalfBoardPrice"
  | "badFullBoardPrice"
  | "badMaxGuests"
  | "badTimes"
  | "badNotice"
  | "badFeatures"
  | "needPhotos";
