import { AmenityEnum, RoomTypeEnum } from "@/constants/domain";
import type { RoomCategory, RoomFilterKey } from "@/content/home";
import type { Room } from "@/models/Room";
import type { Amenity, RoomType } from "@/types/room";

const BED_AMENITIES: readonly Amenity[] = [
  AmenityEnum.KING_BED,
  AmenityEnum.QUEEN_BED,
  AmenityEnum.TWO_SINGLE_BEDS,
  AmenityEnum.ONE_SINGLE_BED,
];

const STANDOUT_PRIORITY: readonly Amenity[] = [
  AmenityEnum.PRIVATE_PLUNGE_POOL,
  AmenityEnum.BUTLER_SERVICE,
  AmenityEnum.PRIVATE_GARDEN,
  AmenityEnum.CONNECTING_ROOMS,
  AmenityEnum.BEACH_ACCESS,
  AmenityEnum.OUTDOOR_SHOWER,
  AmenityEnum.KITCHENETTE,
  AmenityEnum.LIVING_AREA,
  AmenityEnum.DINING_AREA,
  AmenityEnum.BATHTUB,
  AmenityEnum.COFFEE_MACHINE,
  AmenityEnum.MINIBAR,
  AmenityEnum.RAIN_SHOWER,
  AmenityEnum.PRIVATE_TERRACE,
  AmenityEnum.BALCONY,
  AmenityEnum.SEA_VIEW,
  AmenityEnum.GARDEN_VIEW,
  AmenityEnum.BATHROBE,
  AmenityEnum.BREAKFAST_INCLUDED,
];

const ROOM_TYPE_BLURBS: Readonly<Record<RoomType, string>> = {
  [RoomTypeEnum.STANDARD_ROOM]:
    "Peaceful garden-side comfort opening onto a shaded coastal terrace among frangipani and palms.",
  [RoomTypeEnum.DELUXE_ROOM]:
    "Bright coastal room with a breezy sea-facing balcony and generous comfort overlooking Thambili Bay.",
  [RoomTypeEnum.DELUXE_SUITE]:
    "Spacious bedroom paired with a sunlit living area, soaking tub, and wide sea-view balcony.",
  [RoomTypeEnum.PREMIUM_ROOM]:
    "Elevated upper-floor stay featuring sweeping bay views, soaking bathtub, coffee machine, and minibar.",
  [RoomTypeEnum.PREMIUM_SUITE]:
    "Generous suite with an airy living salon, private terrace, coffee machine, and sunset coastal views.",
  [RoomTypeEnum.LUXURY_ROOM]:
    "Refined oceanfront retreat with handcrafted teak interiors, direct beach access, and a deep veranda.",
  [RoomTypeEnum.LUXURY_SUITE]:
    "Flagship beachfront suite with private plunge pool, outdoor shower, living & dining space, and butler service.",
  [RoomTypeEnum.FAMILY_SUITE]:
    "Two connecting bedrooms with a welcoming living and dining area tailored for families and small groups.",
  [RoomTypeEnum.VILLA]:
    "Standalone tropical sanctuary tucked in a private palm garden with plunge pool, kitchenette, and butler service.",
};

/** Classifies a room type into room / suite / villa for homepage filtering and badges. */
export function getRoomCategory(type: RoomType): RoomCategory {
  if (type === RoomTypeEnum.VILLA) return "villa";
  if (type.toLowerCase().includes("suite")) return "suite";
  return "room";
}

/** Summarizes the room's bed amenities (never guesses if none are listed). */
export function getRoomBedLabel(room: Room): string {
  const beds = BED_AMENITIES.filter((bed) => room.has(bed));
  return beds.length > 0 ? beds.join(" + ") : "Bespoke bedding";
}

/** Resolves the room's primary view label and filter key from its Firestore amenities. */
export function getRoomView(room: Room): { key: "sea" | "garden"; label: string } {
  if (room.has(AmenityEnum.SEA_VIEW)) return { key: "sea", label: "Sea view" };
  if (room.has(AmenityEnum.POOL_VIEW) && !room.has(AmenityEnum.GARDEN_VIEW)) {
    return { key: "garden", label: "Pool view" };
  }
  return { key: "garden", label: "Garden view" };
}

const VIEW_AMENITIES: ReadonlySet<Amenity> = new Set([
  AmenityEnum.SEA_VIEW,
  AmenityEnum.GARDEN_VIEW,
  AmenityEnum.POOL_VIEW,
]);

/** Picks up to `count` signature highlight amenities for quick scanning on cards & comparison rows. */
export function getRoomHighlights(room: Room, count = 3, excludeViews = false): Amenity[] {
  const allowed = (amenity: Amenity) => !excludeViews || !VIEW_AMENITIES.has(amenity);
  const picked = STANDOUT_PRIORITY.filter((amenity) => allowed(amenity) && room.has(amenity));
  if (picked.length >= count) return picked.slice(0, count);
  const rest = room.amenities.filter((amenity) => allowed(amenity) && !picked.includes(amenity));
  return [...picked, ...rest].slice(0, count);
}

/** Returns a concise editorial summary matching the room's category. */
export function getRoomBlurb(room: Room): string {
  return ROOM_TYPE_BLURBS[room.type] ?? "Boutique coastal accommodation at Thambili Bay Hotel.";
}

/** Returns whether a live Firestore room matches the selected homepage filter pill. */
export function matchesPublicRoomFilter(room: Room, filter: RoomFilterKey): boolean {
  if (filter === "all") return true;
  const category = getRoomCategory(room.type);
  if (filter === "rooms") return category === "room";
  if (filter === "suites") return category === "suite" || category === "villa";
  if (filter === "family") {
    return (
      room.maxGuests >= 4 ||
      room.type === RoomTypeEnum.FAMILY_SUITE ||
      room.type === RoomTypeEnum.VILLA ||
      room.has(AmenityEnum.TWO_SINGLE_BEDS) ||
      room.has(AmenityEnum.CONNECTING_ROOMS)
    );
  }
  if (filter === "couples") {
    return !room.has(AmenityEnum.TWO_SINGLE_BEDS) && !room.has(AmenityEnum.CONNECTING_ROOMS);
  }
  return getRoomView(room).key === filter;
}

/** Builds a natural Xenia chat prompt anchored on the room's live number, type, and meal plans. */
export function buildRoomInquiryPrompt(room: Room): string {
  return `Hi Xenia, could you tell me about Room ${room.number} (${room.type}), show me photos, and share availability with Bed & Breakfast, Half Board, and Full Board rates?`;
}
