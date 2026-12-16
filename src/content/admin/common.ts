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
    access: "User Access",
  },
  sectionDescriptions: {
    conversations: "Monitor live guest chats, step in when Xenia escalates, or hand threads back anytime.",
    bookings:
      "Register guests at check-in, manage minibar, laundry & extra dining folios, and settle check-outs.",
    payments: "Review received revenue, completed & upcoming stay payments, pending links, and Stripe refunds.",
    dining: "Track prep start times, start kitchen preparation once the change window passes, and mark meals completed.",
    rooms: "Manage room rates, discounts, Half Board & Full Board add-ons, head counts, photos, and availability.",
    access:
      "Send role-based sign-up links by email and manage user roles and granular permissions separately.",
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

export const ROOM_SERVICE_TEXT = {
  pageTitle: "Room Service & Minibar",
  consoleBadge: "Room Service Portal",
  sectionTitle: "Room Bookings & Charges",
  sectionDescription:
    "Record minibar consumption, laundry & pressing, and extra room services on checked-in stays so charges are ready at front-desk check-out.",
  permissionDenied:
    "This account does not have room service access. Ask an admin to grant the roomService role.",
  adminConsole: "Admin console",
  openRoomServicePortal: "Open Room Service Portal",
  navLabel: "Room service navigation",
  statInHouse: "In-house rooms",
  statWithCharges: "Rooms with charges",
  statUnbilledTotal: "Unbilled room charges",
  statArriving: "Arriving soon",
  searchPlaceholder: "Search room #, booking ref, or guest…",
  searchLabel: "Search room bookings",
  filterLabel: "Filter stays",
  filters: {
    checked_in: "Checked in (In-house)",
    all: "All active & past",
    confirmed: "Arriving (Confirmed)",
    checked_out: "Checked out",
  } as Record<string, string>,
  emptyInHouse: "No guests are currently checked in.",
  emptyFilter: "No bookings match your current filter.",
  updateChargesAction: "Update minibar & room charges",
  viewPostedChargesAction: "View posted charges",
  awaitingCheckInNote: "Awaiting front-desk check-in before room service charges can be posted.",
  noChargesPosted: "No minibar, laundry, or room service items logged yet.",
  chargesCountLabel: (count: number) => `${count} ${count === 1 ? "charge item" : "charge items"} logged`,
  modalTitle: (roomNumber: string, ref: string) => `Room ${roomNumber} · Minibar & Room Service (${ref})`,
  modalSubtitle:
    "Log minibar items, laundry, or room services consumed during the stay. Saved charges sync live to the front-desk check-out folio.",
  modalReadOnlyTitle: (roomNumber: string, ref: string) => `Room ${roomNumber} · Posted Charges (${ref})`,
  modalReadOnlySubtitle: "Read-only summary of room service, minibar, and laundry charges posted for this stay.",
  paidLockedBadge: "Paid at reception (locked)",
  dueAtCheckoutBadge: "Billed at check-out",
  roomTabTotalLabel: "Unpaid room charges (for check-out)",
  paidAtReceptionLabel: "Already paid at reception",
  saveChargesButton: "Save room charges",
  savingChargesButton: "Saving charges…",
  chargesSavedToast: (roomNumber: string, ref: string) =>
    `Room ${roomNumber} (${ref}) minibar & room service charges updated.`,
} as const;
