export const ADMIN_TEXT = {
  pageTitle: "Admin",
  title: "Thambili Bay",
  consoleBadge: "Concierge Console",
  viewLiveSite: "View live site",
  checking: "Checking your access…",
  loading: "Loading…",
  noDate: "—",
  retry: "Try again",
  signOut: "Sign out",
  signOutFailed: "Could not sign out. Please try again.",
  permissionDenied: "This account cannot see admin data. Ask the owner to give it admin access.",
  loadFailed: "Could not load this data. Check your connection and try again.",
  navLabel: "Admin sections",
  menu: "Menu",
  closeMenu: "Close menu",
  sections: {
    conversations: "Conversations",
    bookings: "Bookings",
    payments: "Payments",
    dining: "Dining",
    rooms: "Rooms",
  },
  sectionDescriptions: {
    conversations: "Monitor live guest chats, step in when Xenia escalates, or hand threads back anytime.",
    bookings:
      "Register guests at check-in, manage minibar, laundry & extra dining folios, and settle check-outs.",
    payments: "Review received revenue, completed & upcoming stay payments, pending links, and Stripe refunds.",
    dining: "Track prep start times, start kitchen preparation once the change window passes, and mark meals completed.",
    rooms: "Manage room rates, discounts, Half Board & Full Board add-ons, head counts, photos, and availability.",
  },
} as const;

export const RESTAURANT_TEXT = {
  pageTitle: "Restaurant Kitchen",
  consoleBadge: "Restaurant Kitchen",
  sectionTitle: "Dining Orders",
  sectionDescription:
    "Monitor incoming guest meal requests, start preparation once the guest change window closes, and complete orders once served.",
  permissionDenied: "This account does not have restaurant kitchen access. Ask an admin to grant the restaurant role.",
  adminConsole: "Admin console",
  openRestaurantPortal: "Open Restaurant Kitchen",
  navLabel: "Restaurant navigation",
} as const;
