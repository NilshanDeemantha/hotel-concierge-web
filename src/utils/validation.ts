import { AmenityEnum, AVAILABILITY_LIMITS, ROOM_LIMITS, VALIDATION_PATTERNS } from "@/constants/domain";
import type { AvailabilityRangeErrorCode, DateKey } from "@/types/admin";
import type { RoomData, RoomPhotoErrorCode, RoomValidationErrorCode } from "@/types/room";
import { nightsBetween, parseTimeToMinutes } from "./calendar";

/** Validates that check-out is at least `minGapMinutes` earlier in the day than check-in. */
export function validateRoomTimes(checkIn: string, checkOut: string): "badTimes" | null {
  const valid =
    VALIDATION_PATTERNS.time24h.test(checkIn) &&
    VALIDATION_PATTERNS.time24h.test(checkOut) &&
    parseTimeToMinutes(checkIn) - parseTimeToMinutes(checkOut) >= ROOM_LIMITS.minGapMinutes;
  return valid ? null : "badTimes";
}

/** Validates files selected for upload against room photo rules. */
export function validateRoomPhotos(files: File[], existingCount: number, uploadingCount = 0): RoomPhotoErrorCode | null {
  if (files.some((file) => !file.type.startsWith("image/"))) return "notAnImage";
  if (files.some((file) => file.size > ROOM_LIMITS.maxPhotoBytes)) return "tooBig";
  if (existingCount + uploadingCount + files.length > ROOM_LIMITS.maxPhotos) return "tooMany";
  return null;
}

/** Validates that discount percentage is 0 (no discount) or a whole number within the allowed 10–50% range. */
export function validateRoomDiscount(discountPercent: number): "badDiscount" | null {
  const valid =
    discountPercent === 0 ||
    (Number.isInteger(discountPercent) &&
      discountPercent >= ROOM_LIMITS.minDiscountPercent &&
      discountPercent <= ROOM_LIMITS.maxDiscountPercent);
  return valid ? null : "badDiscount";
}

/** Validates that meal-plan supplements are non-negative integers and Full Board >= Half Board. */
export function validateRoomBoardPrices(
  halfBoardMealPrice: number,
  fullBoardMealPrice: number,
): "badHalfBoardPrice" | "badFullBoardPrice" | null {
  if (!Number.isInteger(halfBoardMealPrice) || halfBoardMealPrice < 0 || halfBoardMealPrice > ROOM_LIMITS.maxPrice) {
    return "badHalfBoardPrice";
  }
  if (
    !Number.isInteger(fullBoardMealPrice) ||
    fullBoardMealPrice < halfBoardMealPrice ||
    fullBoardMealPrice > ROOM_LIMITS.maxPrice
  ) {
    return "badFullBoardPrice";
  }
  return null;
}

/** Validates that maximum guest capacity is a whole number within the allowed 1–12 range. */
export function validateRoomMaxGuests(maxGuests: number): "badMaxGuests" | null {
  const valid =
    Number.isInteger(maxGuests) &&
    maxGuests >= ROOM_LIMITS.minMaxGuests &&
    maxGuests <= ROOM_LIMITS.maxMaxGuests;
  return valid ? null : "badMaxGuests";
}

/** Validates a room payload before persistence. Mirrors Firestore security rules. */
export function validateRoom(room: RoomData): RoomValidationErrorCode | null {
  if (!VALIDATION_PATTERNS.roomNumber.test(room.number)) return "badNumber";
  const trimmedName = room.name.trim();
  if (trimmedName.length < 1 || trimmedName.length > ROOM_LIMITS.maxNameLength) return "badName";
  if (!Number.isInteger(room.price) || room.price <= 0 || room.price > ROOM_LIMITS.maxPrice) return "badPrice";
  if (validateRoomDiscount(room.discountPercent)) return "badDiscount";
  const boardError = validateRoomBoardPrices(room.halfBoardMealPrice, room.fullBoardMealPrice);
  if (boardError) return boardError;
  if (validateRoomMaxGuests(room.maxGuests)) return "badMaxGuests";
  if (validateRoomTimes(room.checkIn, room.checkOut)) return "badTimes";
  if (room.notice.trim().length > ROOM_LIMITS.maxNoticeLength) return "badNotice";
  if (room.amenities.includes(AmenityEnum.NON_SMOKING) && room.amenities.includes(AmenityEnum.SMOKING_ALLOWED)) {
    return "badFeatures";
  }
  if (room.photos.length < ROOM_LIMITS.minPhotos) return "needPhotos";
  return null;
}

/** Validates a room availability date range and optional note. */
export function validateAvailabilityRange(from: DateKey, until: DateKey, note: string): AvailabilityRangeErrorCode | null {
  if (!VALIDATION_PATTERNS.isoDate.test(from) || !VALIDATION_PATTERNS.isoDate.test(until)) return "badDates";
  const nights = nightsBetween(from, until);
  if (nights.length === 0) return "badRange";
  if (nights.length > AVAILABILITY_LIMITS.maxNights) return "tooLong";
  if (note.trim().length > AVAILABILITY_LIMITS.maxNoteLength) return "badNote";
  return null;
}
