export const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  // Where an admin lands. /adm itself only redirects here.
  admin: "/adm/conversation",
  // Dedicated kitchen & dining portal for restaurant staff.
  restaurant: "/rst",
  // Dedicated room service & minibar portal for room service staff.
  roomService: "/rms",
  roomServiceCleaning: "/rms/cleaning",
} as const;

/** One page per admin menu item. A new section is its page, an entry here, and its label in ADMIN_TEXT.sections. */
export const ADMIN_PATHS = {
  conversations: "/adm/conversation",
  bookings: "/adm/bookings",
  payments: "/adm/payments",
  dining: "/adm/dining",
  rooms: "/adm/rooms",
  cleaning: "/adm/cleaning",
  access: "/adm/access",
} as const;

/** Anchor ids of the home page sections, shared by the sections and the header links. */
export const SECTION_IDS = {
  gallery: "gallery",
  rooms: "rooms",
  dining: "dining",
  concierge: "concierge",
  experiences: "experiences",
  contact: "contact",
} as const;
