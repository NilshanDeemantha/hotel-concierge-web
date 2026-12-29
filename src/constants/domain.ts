export const APP_LOCALE = {
  currency: "LKR",
  locale: "en-LK",
} as const;

/**
 * Firestore read caps per collection.
 * Add cursor pagination when hotel volume exceeds these limits.
 */
export const COLLECTION_LIMITS = {
  rooms: 200,
  conversations: 100,
  messages: 500,
  guestChatHistory: 50,
  availability: 120,
  bookings: 200,
  payments: 200,
  diningRequests: 200,
  roomCleanings: 200,
  cleaningAssignments: 200,
} as const;

/** Canonical room type enum (must match RoomType in server enums.py and firestore.rules). */
export enum RoomTypeEnum {
  STANDARD_ROOM = "Standard Room",
  DELUXE_ROOM = "Deluxe Room",
  DELUXE_SUITE = "Deluxe Suite",
  PREMIUM_ROOM = "Premium Room",
  PREMIUM_SUITE = "Premium Suite",
  LUXURY_ROOM = "Luxury Room",
  LUXURY_SUITE = "Luxury Suite",
  FAMILY_SUITE = "Family Suite",
  VILLA = "Villa",
}

/** Canonical amenity enum (must match Amenity in server enums.py and firestore.rules). */
export enum AmenityEnum {
  KING_BED = "King bed",
  QUEEN_BED = "Queen bed",
  TWO_SINGLE_BEDS = "2 single beds",
  ONE_SINGLE_BED = "1 single bed",
  AIR_CONDITIONING = "Air conditioning",
  CEILING_FAN = "Ceiling fan",
  WARDROBE = "Wardrobe",
  WIFI = "Wi-Fi",
  TV = "TV",
  HOT_WATER = "Hot water",
  MINI_FRIDGE = "Mini fridge",
  TEA_AND_COFFEE = "Tea and coffee",
  SAFE = "Safe",
  DESK = "Desk",
  BALCONY = "Balcony",
  SEA_VIEW = "Sea view",
  BATHTUB = "Bathtub",
  HAIR_DRYER = "Hair dryer",
  IRON = "Iron",
  GARDEN_VIEW = "Garden view",
  POOL_VIEW = "Pool view",
  PRIVATE_BATHROOM = "Private bathroom",
  FREE_TOILETRIES = "Free toiletries",
  TOWELS = "Towels",
  SLIPPERS = "Slippers",
  MOSQUITO_NET = "Mosquito net",
  SEATING_AREA = "Seating area",
  TELEPHONE = "Telephone",
  SATELLITE_CHANNELS = "Satellite channels",
  DAILY_HOUSEKEEPING = "Daily housekeeping",
  ROOM_SERVICE = "Room service",
  LAUNDRY_SERVICE = "Laundry service (paid)",
  FREE_PARKING = "Free parking",
  BREAKFAST_INCLUDED = "Breakfast included",
  EXTRA_BED = "Extra bed on request (paid)",
  PETS_ALLOWED = "Pets allowed",
  NON_SMOKING = "Non-smoking",
  SMOKING_ALLOWED = "Smoking allowed",
  PRIVATE_TERRACE = "Private terrace",
  PRIVATE_PLUNGE_POOL = "Private plunge pool",
  PRIVATE_GARDEN = "Private garden",
  LIVING_AREA = "Living area",
  DINING_AREA = "Dining area",
  KITCHENETTE = "Kitchenette",
  COFFEE_MACHINE = "Coffee machine",
  MINIBAR = "Minibar",
  BATHROBE = "Bathrobe",
  RAIN_SHOWER = "Rain shower",
  OUTDOOR_SHOWER = "Outdoor shower",
  CONNECTING_ROOMS = "Connecting rooms",
  SOUNDPROOFING = "Soundproofing",
  BLUETOOTH_SPEAKER = "Bluetooth speaker",
  BUTLER_SERVICE = "Butler service",
  BEACH_ACCESS = "Beach access",
}

/** Logical groupings for rendering amenities cleanly in the admin room editor. */
export enum AmenityGroupEnum {
  BEDS_AND_LAYOUT = "Beds & layout",
  VIEWS_AND_OUTDOOR = "Views & outdoor",
  BATH_AND_WELLNESS = "Bath & wellness",
  DINING_AND_REFRESHMENTS = "Dining & refreshments",
  TECH_AND_COMFORT = "Tech & comfort",
  SERVICES_AND_POLICIES = "Services & policies",
}

/** Must match ROOM_TYPES and AMENITIES in firestore.rules of the server repository. */
export const ROOM_TYPES = [
  RoomTypeEnum.STANDARD_ROOM,
  RoomTypeEnum.DELUXE_ROOM,
  RoomTypeEnum.DELUXE_SUITE,
  RoomTypeEnum.PREMIUM_ROOM,
  RoomTypeEnum.PREMIUM_SUITE,
  RoomTypeEnum.LUXURY_ROOM,
  RoomTypeEnum.LUXURY_SUITE,
  RoomTypeEnum.FAMILY_SUITE,
  RoomTypeEnum.VILLA,
] as const;

export const AMENITIES = [
  AmenityEnum.KING_BED,
  AmenityEnum.QUEEN_BED,
  AmenityEnum.TWO_SINGLE_BEDS,
  AmenityEnum.ONE_SINGLE_BED,
  AmenityEnum.AIR_CONDITIONING,
  AmenityEnum.CEILING_FAN,
  AmenityEnum.WARDROBE,
  AmenityEnum.WIFI,
  AmenityEnum.TV,
  AmenityEnum.HOT_WATER,
  AmenityEnum.MINI_FRIDGE,
  AmenityEnum.TEA_AND_COFFEE,
  AmenityEnum.SAFE,
  AmenityEnum.DESK,
  AmenityEnum.BALCONY,
  AmenityEnum.SEA_VIEW,
  AmenityEnum.BATHTUB,
  AmenityEnum.HAIR_DRYER,
  AmenityEnum.IRON,
  AmenityEnum.GARDEN_VIEW,
  AmenityEnum.POOL_VIEW,
  AmenityEnum.PRIVATE_BATHROOM,
  AmenityEnum.FREE_TOILETRIES,
  AmenityEnum.TOWELS,
  AmenityEnum.SLIPPERS,
  AmenityEnum.MOSQUITO_NET,
  AmenityEnum.SEATING_AREA,
  AmenityEnum.TELEPHONE,
  AmenityEnum.SATELLITE_CHANNELS,
  AmenityEnum.DAILY_HOUSEKEEPING,
  AmenityEnum.ROOM_SERVICE,
  AmenityEnum.LAUNDRY_SERVICE,
  AmenityEnum.FREE_PARKING,
  AmenityEnum.BREAKFAST_INCLUDED,
  AmenityEnum.EXTRA_BED,
  AmenityEnum.PETS_ALLOWED,
  AmenityEnum.NON_SMOKING,
  AmenityEnum.SMOKING_ALLOWED,
  AmenityEnum.PRIVATE_TERRACE,
  AmenityEnum.PRIVATE_PLUNGE_POOL,
  AmenityEnum.PRIVATE_GARDEN,
  AmenityEnum.LIVING_AREA,
  AmenityEnum.DINING_AREA,
  AmenityEnum.KITCHENETTE,
  AmenityEnum.COFFEE_MACHINE,
  AmenityEnum.MINIBAR,
  AmenityEnum.BATHROBE,
  AmenityEnum.RAIN_SHOWER,
  AmenityEnum.OUTDOOR_SHOWER,
  AmenityEnum.CONNECTING_ROOMS,
  AmenityEnum.SOUNDPROOFING,
  AmenityEnum.BLUETOOTH_SPEAKER,
  AmenityEnum.BUTLER_SERVICE,
  AmenityEnum.BEACH_ACCESS,
] as const;

export const CORE_ROOM_AMENITIES: readonly AmenityEnum[] = [
  AmenityEnum.AIR_CONDITIONING,
  AmenityEnum.WARDROBE,
  AmenityEnum.WIFI,
  AmenityEnum.HOT_WATER,
  AmenityEnum.MINI_FRIDGE,
  AmenityEnum.TEA_AND_COFFEE,
  AmenityEnum.SAFE,
  AmenityEnum.PRIVATE_BATHROOM,
  AmenityEnum.FREE_TOILETRIES,
  AmenityEnum.TOWELS,
  AmenityEnum.DAILY_HOUSEKEEPING,
  AmenityEnum.BREAKFAST_INCLUDED,
  AmenityEnum.NON_SMOKING,
];

function canonicalAmenities(...extras: AmenityEnum[]): readonly AmenityEnum[] {
  const selected = new Set<AmenityEnum>([...CORE_ROOM_AMENITIES, ...extras]);
  return AMENITIES.filter((amenity) => selected.has(amenity));
}

/** Required/default amenities pre-checked when creating a room of each RoomTypeEnum. */
export const ROOM_TYPE_DEFAULT_AMENITIES: Readonly<Record<RoomTypeEnum, readonly AmenityEnum[]>> = {
  [RoomTypeEnum.STANDARD_ROOM]: canonicalAmenities(
    AmenityEnum.QUEEN_BED,
    AmenityEnum.CEILING_FAN,
    AmenityEnum.GARDEN_VIEW,
    AmenityEnum.PRIVATE_TERRACE,
  ),
  [RoomTypeEnum.DELUXE_ROOM]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TV,
    AmenityEnum.BALCONY,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.DELUXE_SUITE]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TV,
    AmenityEnum.BALCONY,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.LIVING_AREA,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.PREMIUM_ROOM]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TV,
    AmenityEnum.DESK,
    AmenityEnum.BALCONY,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.COFFEE_MACHINE,
    AmenityEnum.MINIBAR,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.PREMIUM_SUITE]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TV,
    AmenityEnum.SATELLITE_CHANNELS,
    AmenityEnum.DESK,
    AmenityEnum.BALCONY,
    AmenityEnum.PRIVATE_TERRACE,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.LIVING_AREA,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.COFFEE_MACHINE,
    AmenityEnum.MINIBAR,
    AmenityEnum.BLUETOOTH_SPEAKER,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.EXTRA_BED,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.LUXURY_ROOM]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.CEILING_FAN,
    AmenityEnum.TV,
    AmenityEnum.SATELLITE_CHANNELS,
    AmenityEnum.BALCONY,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.COFFEE_MACHINE,
    AmenityEnum.MINIBAR,
    AmenityEnum.BLUETOOTH_SPEAKER,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.BEACH_ACCESS,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.LUXURY_SUITE]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.CEILING_FAN,
    AmenityEnum.TV,
    AmenityEnum.SATELLITE_CHANNELS,
    AmenityEnum.DESK,
    AmenityEnum.BALCONY,
    AmenityEnum.PRIVATE_TERRACE,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.LIVING_AREA,
    AmenityEnum.DINING_AREA,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.OUTDOOR_SHOWER,
    AmenityEnum.PRIVATE_PLUNGE_POOL,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.COFFEE_MACHINE,
    AmenityEnum.MINIBAR,
    AmenityEnum.BLUETOOTH_SPEAKER,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.BEACH_ACCESS,
    AmenityEnum.BUTLER_SERVICE,
    AmenityEnum.EXTRA_BED,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.FAMILY_SUITE]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TWO_SINGLE_BEDS,
    AmenityEnum.CONNECTING_ROOMS,
    AmenityEnum.TV,
    AmenityEnum.SATELLITE_CHANNELS,
    AmenityEnum.BALCONY,
    AmenityEnum.SEA_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.LIVING_AREA,
    AmenityEnum.DINING_AREA,
    AmenityEnum.BATHTUB,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.EXTRA_BED,
    AmenityEnum.ROOM_SERVICE,
  ),
  [RoomTypeEnum.VILLA]: canonicalAmenities(
    AmenityEnum.KING_BED,
    AmenityEnum.TWO_SINGLE_BEDS,
    AmenityEnum.CEILING_FAN,
    AmenityEnum.TV,
    AmenityEnum.SATELLITE_CHANNELS,
    AmenityEnum.PRIVATE_TERRACE,
    AmenityEnum.PRIVATE_GARDEN,
    AmenityEnum.PRIVATE_PLUNGE_POOL,
    AmenityEnum.GARDEN_VIEW,
    AmenityEnum.POOL_VIEW,
    AmenityEnum.SEATING_AREA,
    AmenityEnum.LIVING_AREA,
    AmenityEnum.DINING_AREA,
    AmenityEnum.KITCHENETTE,
    AmenityEnum.BATHTUB,
    AmenityEnum.RAIN_SHOWER,
    AmenityEnum.OUTDOOR_SHOWER,
    AmenityEnum.BATHROBE,
    AmenityEnum.SLIPPERS,
    AmenityEnum.HAIR_DRYER,
    AmenityEnum.IRON,
    AmenityEnum.COFFEE_MACHINE,
    AmenityEnum.MINIBAR,
    AmenityEnum.BLUETOOTH_SPEAKER,
    AmenityEnum.SOUNDPROOFING,
    AmenityEnum.BEACH_ACCESS,
    AmenityEnum.BUTLER_SERVICE,
    AmenityEnum.FREE_PARKING,
    AmenityEnum.ROOM_SERVICE,
  ),
};

/** Returns a fresh mutable list of default amenities in canonical order for a room type. */
export function getDefaultAmenitiesForRoomType(type: RoomTypeEnum): AmenityEnum[] {
  return [...ROOM_TYPE_DEFAULT_AMENITIES[type]];
}

/** Default discount percentage (10–50%) pre-filled per room type (must match server enums.py). */
export const ROOM_TYPE_DEFAULT_DISCOUNT: Readonly<Record<RoomTypeEnum, number>> = {
  [RoomTypeEnum.STANDARD_ROOM]: 10,
  [RoomTypeEnum.DELUXE_ROOM]: 15,
  [RoomTypeEnum.DELUXE_SUITE]: 20,
  [RoomTypeEnum.PREMIUM_ROOM]: 20,
  [RoomTypeEnum.PREMIUM_SUITE]: 25,
  [RoomTypeEnum.LUXURY_ROOM]: 25,
  [RoomTypeEnum.LUXURY_SUITE]: 30,
  [RoomTypeEnum.FAMILY_SUITE]: 35,
  [RoomTypeEnum.VILLA]: 40,
};

/** Returns the default discount percentage (10–50%) for a room type. */
export function getDefaultDiscountForRoomType(type: RoomTypeEnum): number {
  return ROOM_TYPE_DEFAULT_DISCOUNT[type];
}

/** Default per-night meal-plan add-ons in LKR: halfBoard (+1 meal) & fullBoard (+2 meals). Matches server enums.py. */
export const ROOM_TYPE_DEFAULT_BOARD_SUPPLEMENTS: Readonly<
  Record<RoomTypeEnum, { readonly halfBoardMealPrice: number; readonly fullBoardMealPrice: number }>
> = {
  [RoomTypeEnum.STANDARD_ROOM]: { halfBoardMealPrice: 4500, fullBoardMealPrice: 8500 },
  [RoomTypeEnum.DELUXE_ROOM]: { halfBoardMealPrice: 5500, fullBoardMealPrice: 10000 },
  [RoomTypeEnum.DELUXE_SUITE]: { halfBoardMealPrice: 6000, fullBoardMealPrice: 11000 },
  [RoomTypeEnum.PREMIUM_ROOM]: { halfBoardMealPrice: 6000, fullBoardMealPrice: 11000 },
  [RoomTypeEnum.PREMIUM_SUITE]: { halfBoardMealPrice: 6500, fullBoardMealPrice: 12000 },
  [RoomTypeEnum.LUXURY_ROOM]: { halfBoardMealPrice: 7000, fullBoardMealPrice: 13000 },
  [RoomTypeEnum.LUXURY_SUITE]: { halfBoardMealPrice: 8000, fullBoardMealPrice: 15000 },
  [RoomTypeEnum.FAMILY_SUITE]: { halfBoardMealPrice: 9500, fullBoardMealPrice: 17500 },
  [RoomTypeEnum.VILLA]: { halfBoardMealPrice: 11000, fullBoardMealPrice: 20000 },
};

/** Returns default per-night meal-plan add-ons for a room type. */
export function getDefaultBoardSupplementsForRoomType(type: RoomTypeEnum): {
  halfBoardMealPrice: number;
  fullBoardMealPrice: number;
} {
  return { ...ROOM_TYPE_DEFAULT_BOARD_SUPPLEMENTS[type] };
}

/** Default maximum guest capacity (head count) per room type (must match server enums.py). */
export const ROOM_TYPE_DEFAULT_MAX_GUESTS: Readonly<Record<RoomTypeEnum, number>> = {
  [RoomTypeEnum.STANDARD_ROOM]: 2,
  [RoomTypeEnum.DELUXE_ROOM]: 2,
  [RoomTypeEnum.DELUXE_SUITE]: 3,
  [RoomTypeEnum.PREMIUM_ROOM]: 2,
  [RoomTypeEnum.PREMIUM_SUITE]: 3,
  [RoomTypeEnum.LUXURY_ROOM]: 2,
  [RoomTypeEnum.LUXURY_SUITE]: 4,
  [RoomTypeEnum.FAMILY_SUITE]: 4,
  [RoomTypeEnum.VILLA]: 6,
};

/** Returns the default maximum guest capacity for a room type. */
export function getDefaultMaxGuestsForRoomType(type: RoomTypeEnum): number {
  return ROOM_TYPE_DEFAULT_MAX_GUESTS[type] ?? 2;
}

/** Computes the nightly price after discount, rounded half-up to the nearest whole rupee (matches server & firestore.rules). */
export function calculateDiscountedPrice(price: number, discountPercent: number): number {
  if (!Number.isFinite(price) || price <= 0) return 0;
  const wholePrice = Math.round(price);
  if (!Number.isFinite(discountPercent) || discountPercent <= 0) return wholePrice;
  const wholeDiscount = Math.round(discountPercent);
  return Math.floor((wholePrice * (100 - wholeDiscount) + 50) / 100);
}

/** Categorized amenities for clean, scannable selection in the admin room form. */
export const AMENITY_GROUPS: ReadonlyArray<{ group: AmenityGroupEnum; items: readonly AmenityEnum[] }> = [
  {
    group: AmenityGroupEnum.BEDS_AND_LAYOUT,
    items: [
      AmenityEnum.KING_BED,
      AmenityEnum.QUEEN_BED,
      AmenityEnum.TWO_SINGLE_BEDS,
      AmenityEnum.ONE_SINGLE_BED,
      AmenityEnum.CONNECTING_ROOMS,
      AmenityEnum.SEATING_AREA,
      AmenityEnum.LIVING_AREA,
      AmenityEnum.DINING_AREA,
      AmenityEnum.WARDROBE,
      AmenityEnum.DESK,
    ],
  },
  {
    group: AmenityGroupEnum.VIEWS_AND_OUTDOOR,
    items: [
      AmenityEnum.SEA_VIEW,
      AmenityEnum.GARDEN_VIEW,
      AmenityEnum.POOL_VIEW,
      AmenityEnum.BALCONY,
      AmenityEnum.PRIVATE_TERRACE,
      AmenityEnum.PRIVATE_GARDEN,
      AmenityEnum.PRIVATE_PLUNGE_POOL,
      AmenityEnum.BEACH_ACCESS,
    ],
  },
  {
    group: AmenityGroupEnum.BATH_AND_WELLNESS,
    items: [
      AmenityEnum.PRIVATE_BATHROOM,
      AmenityEnum.HOT_WATER,
      AmenityEnum.RAIN_SHOWER,
      AmenityEnum.OUTDOOR_SHOWER,
      AmenityEnum.BATHTUB,
      AmenityEnum.FREE_TOILETRIES,
      AmenityEnum.TOWELS,
      AmenityEnum.BATHROBE,
      AmenityEnum.SLIPPERS,
      AmenityEnum.HAIR_DRYER,
    ],
  },
  {
    group: AmenityGroupEnum.DINING_AND_REFRESHMENTS,
    items: [
      AmenityEnum.BREAKFAST_INCLUDED,
      AmenityEnum.TEA_AND_COFFEE,
      AmenityEnum.COFFEE_MACHINE,
      AmenityEnum.MINI_FRIDGE,
      AmenityEnum.MINIBAR,
      AmenityEnum.KITCHENETTE,
      AmenityEnum.ROOM_SERVICE,
    ],
  },
  {
    group: AmenityGroupEnum.TECH_AND_COMFORT,
    items: [
      AmenityEnum.AIR_CONDITIONING,
      AmenityEnum.CEILING_FAN,
      AmenityEnum.WIFI,
      AmenityEnum.TV,
      AmenityEnum.SATELLITE_CHANNELS,
      AmenityEnum.BLUETOOTH_SPEAKER,
      AmenityEnum.TELEPHONE,
      AmenityEnum.SAFE,
      AmenityEnum.IRON,
      AmenityEnum.MOSQUITO_NET,
      AmenityEnum.SOUNDPROOFING,
    ],
  },
  {
    group: AmenityGroupEnum.SERVICES_AND_POLICIES,
    items: [
      AmenityEnum.DAILY_HOUSEKEEPING,
      AmenityEnum.BUTLER_SERVICE,
      AmenityEnum.LAUNDRY_SERVICE,
      AmenityEnum.FREE_PARKING,
      AmenityEnum.EXTRA_BED,
      AmenityEnum.PETS_ALLOWED,
      AmenityEnum.NON_SMOKING,
      AmenityEnum.SMOKING_ALLOWED,
    ],
  },
];

/** Default amenities for the initial room type; kept for backwards compatibility. */
export const DEFAULT_AMENITIES: readonly (typeof AMENITIES)[number][] =
  ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.STANDARD_ROOM];

/** Must match room rules in firestore.rules and the 5 MB limit in storage.rules (server repo). */
export const ROOM_LIMITS = {
  maxPrice: 10_000_000, // whole rupees per night
  minDiscountPercent: 10,
  maxDiscountPercent: 50,
  minMaxGuests: 1,
  maxMaxGuests: 12,
  maxNameLength: 60,
  maxNumberLength: 10,
  maxNoticeLength: 300,
  minPhotos: 5,
  maxPhotos: 10,
  defaultCheckIn: "14:00",
  defaultCheckOut: "11:00",
  minGapMinutes: 120,
  maxPhotoBytes: 5 * 1024 * 1024 - 1,
} as const;

export const AVAILABILITY_LIMITS = {
  maxNights: 60, // at most this many nights in one change, matching admin_set_availability
  maxNoteLength: 200,
} as const;

export const CHAT_LIMITS = {
  // Same limit as the server, which is the authoritative check.
  maxMessageChars: 1000,
  maxFileNameChars: 120,
  // Voice notes stop recording after this long; 32 kbps keeps two minutes well under the 5 MB upload limit.
  maxVoiceSeconds: 120,
  voiceBitsPerSecond: 32_000,
} as const;

/** Room cleaning checklist: every item must be ticked (ids must match CleaningTask in server enums.py). */
export const CLEANING_CHECKLIST = [
  { id: "bed", label: "Bed made with clean linen" },
  { id: "bathroom", label: "Bathroom cleaned" },
  { id: "towels", label: "Towels and toiletries replaced" },
  { id: "floor", label: "Floor cleaned" },
  { id: "surfaces", label: "Surfaces dusted" },
  { id: "rubbish", label: "Rubbish emptied" },
  { id: "minibar", label: "Minibar, tea and water refilled" },
  { id: "appliances", label: "Lights, AC and TV checked" },
] as const;

/** Must match MAX_REQUEST_CHARS in bookings/constants.py (server repo). */
export const MAX_ROOM_REQUEST_CHARS = 80;
/** One-tap choices for an admin; anything else is typed. */
export const COMMON_ROOM_REQUESTS = ["Extra bed", "Baby cot"] as const;

/** Must match cleaning/constants.py and storage.rules (server repo); the server is the authoritative check. */
export const CLEANING_LIMITS = {
  minVideoSeconds: 30,
  maxVideoSeconds: 120,
  maxVideoBytes: 50 * 1024 * 1024,
  // About 15 MB for two minutes, so a slow hotel Wi-Fi can still upload it.
  videoBitsPerSecond: 1_000_000,
  videoWidth: 960,
  videoHeight: 540,
  videoFrameRate: 24,
} as const;

/** Official Google Maps direct Write-a-Review URL for Thambili Bay Hotel (must match server config.py). */
export const GOOGLE_PLACE_ID = "ChIJiR-8v89z4ToRi-o8ocE9STY";
export const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

/** Stay aspects rated in the check-out Google review modal (must match server ReviewCategory). */
export enum ReviewCategoryEnum {
  ROOM = "room",
  FOOD = "food",
  PLACE = "place",
  VALUE = "value",
  SERVICE = "service",
}

/** Per-category quality choices in the check-out review modal (must match server ReviewOption). */
export enum ReviewOptionEnum {
  EXCELLENT = "excellent",
  GOOD = "good",
  NORMAL = "normal",
  BAD = "bad",
}

export const REVIEW_CATEGORIES = [
  ReviewCategoryEnum.ROOM,
  ReviewCategoryEnum.FOOD,
  ReviewCategoryEnum.PLACE,
  ReviewCategoryEnum.VALUE,
  ReviewCategoryEnum.SERVICE,
] as const;

export const REVIEW_OPTIONS = [
  ReviewOptionEnum.EXCELLENT,
  ReviewOptionEnum.GOOD,
  ReviewOptionEnum.NORMAL,
  ReviewOptionEnum.BAD,
] as const;

export const REVIEW_LIMITS = {
  minStars: 1,
  maxStars: 5,
  maxNoteChars: 500,
  maxMessageChars: 1500,
} as const;

export const AUTH_LIMITS = {
  minPasswordLength: 8,
  maxNameLength: 80,
} as const;

export const VALIDATION_PATTERNS = {
  // Same pattern as the server, which is the authoritative check.
  phone: "[+0-9 \\(\\)\\-]{6,20}",
  roomNumber: /^[A-Za-z0-9-]{1,10}$/,
  time24h: /^([01]\d|2[0-3]):[0-5]\d$/,
  isoDate: /^\d{4}-\d{2}-\d{2}$/,
} as const;

export const STORAGE_KEYS = {
  chatPanel: "chat-panel",
  chatDraft: "chat-draft",
} as const;

/** Booking party bounds (must match MAX_ADULTS / MAX_CHILDREN in server bookings/constants.py). */
export const STAY_PARTY_LIMITS = {
  minAdults: 1,
  maxAdults: 6,
  minChildren: 0,
  maxChildren: 6,
  maxNights: 14,
} as const;

export const HERO_IMAGE = {
  src: "/images/hero-beach.jpg",
  alt: "Palm trees on a red-earth headland above a turquoise sea",
} as const;

export const ADMIN_HEADER_SLOT_ID = "admin-header-slot";

/** Front-desk check-in registration & folio settlement limits (must match firestore.rules). */
export const FRONT_DESK_LIMITS = {
  maxPrimaryNameChars: 80,
  minIdNumberChars: 2,
  maxIdNumberChars: 32,
  minNationalityChars: 2,
  maxNationalityChars: 60,
  minPhoneChars: 6,
  maxPhoneChars: 20,
  maxEmailChars: 120,
  maxAddressChars: 200,
  maxVehicleNumberChars: 20,
  maxAdultsCount: 12,
  maxChildrenCount: 12,
  minKeyCards: 1,
  maxKeyCards: 12,
  maxNotesChars: 300,
  maxFolioItems: 50,
  maxItemLabelChars: 80,
  maxItemQuantity: 50,
  maxItemUnitPriceLKR: 5_000_000,
  maxDiscountReasonChars: 200,
  maxPaymentRefChars: 80,
} as const;

export type IncidentalCatalogEntry = {
  readonly code: string;
  readonly category: "minibar" | "laundry" | "extra_service";
  readonly label: string;
  readonly unitPriceLKR: number;
};

/** Built-in hotel price catalog for Minibar, Laundry & Pressing, and Extra Services (no damages). */
export const INCIDENTAL_CATALOG: ReadonlyArray<IncidentalCatalogEntry> = [
  // Minibar
  { code: "mb-water", category: "minibar", label: "Mineral Water (500 ml)", unitPriceLKR: 350 },
  { code: "mb-sparkling", category: "minibar", label: "Sparkling Water (330 ml)", unitPriceLKR: 650 },
  { code: "mb-soda", category: "minibar", label: "Soft Drink / Ginger Beer", unitPriceLKR: 550 },
  { code: "mb-juice", category: "minibar", label: "King Coconut / Fresh Juice", unitPriceLKR: 750 },
  { code: "mb-lager", category: "minibar", label: "Lion Lager Can (330 ml)", unitPriceLKR: 1200 },
  { code: "mb-cashews", category: "minibar", label: "Roasted Sri Lankan Cashews (100 g)", unitPriceLKR: 1450 },
  { code: "mb-crisps", category: "minibar", label: "Potato Crisps / Pringles", unitPriceLKR: 1100 },
  { code: "mb-chocolate", category: "minibar", label: "Artisan Chocolate Bar", unitPriceLKR: 1250 },

  // Laundry & Pressing
  { code: "ld-shirt", category: "laundry", label: "Shirt / Blouse (Wash & Iron)", unitPriceLKR: 750 },
  { code: "ld-trousers", category: "laundry", label: "Trousers / Skirt (Wash & Iron)", unitPriceLKR: 950 },
  { code: "ld-dress", category: "laundry", label: "Dress / Kurta (Wash & Iron)", unitPriceLKR: 1200 },
  { code: "ld-press", category: "laundry", label: "Express Pressing Only (Per Item)", unitPriceLKR: 500 },
  { code: "ld-suit", category: "laundry", label: "Suit / Jacket (Dry Clean)", unitPriceLKR: 2500 },
  { code: "ld-bag", category: "laundry", label: "Wash & Fold Laundry Bag (Per kg)", unitPriceLKR: 1400 },

  // Extra Services
  { code: "sv-extrabed", category: "extra_service", label: "Extra Bed / Rollaway (Per Night)", unitPriceLKR: 6500 },
  { code: "sv-early-in", category: "extra_service", label: "Early Check-In Fee", unitPriceLKR: 7500 },
  { code: "sv-late-out", category: "extra_service", label: "Late Check-Out Fee", unitPriceLKR: 7500 },
  { code: "sv-airport", category: "extra_service", label: "Airport Transfer (Colombo BIA)", unitPriceLKR: 28000 },
  { code: "sv-local-ride", category: "extra_service", label: "Galle Fort / Local Transfer", unitPriceLKR: 3500 },
  { code: "sv-spa", category: "extra_service", label: "Spa Treatment (Reception Booking)", unitPriceLKR: 12000 },
  { code: "sv-excursion", category: "extra_service", label: "Guided Excursion / Boat Ride", unitPriceLKR: 9500 },
] as const;
