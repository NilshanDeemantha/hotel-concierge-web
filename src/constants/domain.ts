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
  diningRequests: 200,
} as const;

/** Must match ROOM_TYPES and AMENITIES in firestore.rules of the server repository. */
export const ROOM_TYPES = ["Garden Room", "Sea View Deluxe", "Family Suite"] as const;

export const AMENITIES = [
  "King bed",
  "Queen bed",
  "2 single beds",
  "1 single bed",
  "Air conditioning",
  "Ceiling fan",
  "Wardrobe",
  "Wi-Fi",
  "TV",
  "Hot water",
  "Mini fridge",
  "Tea and coffee",
  "Safe",
  "Desk",
  "Balcony",
  "Sea view",
  "Bathtub",
  "Hair dryer",
  "Iron",
  "Garden view",
  "Pool view",
  "Private bathroom",
  "Free toiletries",
  "Towels",
  "Slippers",
  "Mosquito net",
  "Seating area",
  "Telephone",
  "Satellite channels",
  "Daily housekeeping",
  "Room service",
  "Laundry service (paid)",
  "Free parking",
  "Breakfast included",
  "Extra bed on request (paid)",
  "Pets allowed",
  "Non-smoking",
  "Smoking allowed",
] as const;

/** Ticked when a new room is started; staff untick what the room does not have. */
export const DEFAULT_AMENITIES: readonly (typeof AMENITIES)[number][] = [
  "Wi-Fi",
  "Hot water",
  "Private bathroom",
  "Free toiletries",
  "Towels",
  "Wardrobe",
  "Daily housekeeping",
];

/** Must match room rules in firestore.rules and the 5 MB limit in storage.rules (server repo). */
export const ROOM_LIMITS = {
  maxPrice: 10_000_000, // whole rupees per night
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
} as const;

export const HERO_IMAGE = {
  src: "/images/hero-beach.jpg",
  alt: "Palm trees on a red-earth headland above a turquoise sea",
} as const;

export const ADMIN_HEADER_SLOT_ID = "admin-header-slot";
