import { formatCurrency } from "@/utils/format";

export const BOOKINGS_TEXT = {
  empty: "No bookings yet.",
  emptyFilter: "No bookings match your current filters.",
  filterLabel: "Filter by status",
  dateFilterLabel: "Stay dates",
  searchPlaceholder: "Search ref, guest, ID/passport, or room…",
  searchLabel: "Search bookings",
  statTotal: "Total bookings",
  statInHouse: "Checked in (In-house)",
  statConfirmed: "Confirmed (Due in)",
  statCompleted: "Checked out",
  statPending: "Awaiting payment",
  totalLabel: "Package stay total",
  extrasLabel: "In-stay extras",
  all: "All",
  statuses: {
    checked_in: "Checked in",
    confirmed: "Confirmed",
    checked_out: "Checked out",
    completed: "Completed",
    payment_pending: "Awaiting payment",
    cancelled: "Cancelled",
  } as Record<string, string>,
  completedStayNote: (checkOut: string) => `Stay completed on ${checkOut}`,
  checkedInNote: (when: string, keys: number) =>
    `Checked in ${when} · ${keys} ${keys === 1 ? "key card" : "key cards"} issued`,
  checkedOutNote: (when: string, extrasLKR: number) =>
    extrasLKR > 0
      ? `Checked out ${when} · Extras ${formatCurrency(extrasLKR)} settled`
      : `Checked out ${when} · No extra charges`,
  room: (number: string, name: string, mealPlan?: string) => {
    const label = mealPlan ? BOOKINGS_TEXT.mealPlans[mealPlan] ?? mealPlan : "";
    const roomPart =
      name && name.trim().toLowerCase() !== `room ${number}`.toLowerCase()
        ? `Room ${number} · ${name}`
        : `Room ${number}`;
    return label ? `${roomPart} · ${label}` : roomPart;
  },
  mealPlans: {
    BB: "Bed & Breakfast",
    HB: "Half Board",
    FB: "Full Board",
  } as Record<string, string>,
  mealPlanAllowanceHint: {
    BB: "Breakfast included · Lunch & Dinner billed extra",
    HB: "Breakfast + 1 extra meal/night included · Additional meals billed extra",
    FB: "Breakfast, Lunch & Dinner included · Extra orders beyond party allowance billed extra",
  } as Record<string, string>,
  stay: (checkIn: string, checkOut: string, nights: number) =>
    `${checkIn} → ${checkOut} · ${nights} ${nights === 1 ? "night" : "nights"}`,
  party: (adults: number, children: number) => {
    const a = `${adults} ${adults === 1 ? "adult" : "adults"}`;
    return children > 0 ? `${a} · ${children} ${children === 1 ? "child" : "children"}` : a;
  },
  total: formatCurrency,
  payUntil: (when: string) => `Pay by ${when}`,
  paidOn: (when: string) => `Package paid ${when}`,
  refund: (amount: string, percent: number) => `Refund ${amount} (${percent}%)`,
  refundFailed: "Refund failed: refund by hand in Stripe",
  reasons: {
    payment_not_received: "Not paid by the deadline",
    payment_link_expired: "Payment time ran out",
    payment_failed: "Payment failed",
    guest_request: "Cancelled by the guest",
  } as Record<string, string>,
  booked: (when: string) => `Booked ${when}`,

  // Card action buttons
  checkInAction: "Check in guest",
  manageFolioAction: "Folio & charges",
  checkOutAction: "Check out",
  viewStayAction: "Stay & folio receipt",

  // Check-in modal
  checkInModalTitle: (ref: string) => `Guest Check-In · ${ref}`,
  checkInModalSubtitle: "Complete identity verification, guest registration card, and room key handover.",
  earlyArrivalBanner: (scheduledDate: string) =>
    `Early arrival: scheduled check-in date is ${scheduledDate}. Ensure the room is inspected and ready before handing over keys.`,
  noAdvanceNotice: "Room & meal package already paid online. No cash advance or security deposit required at check-in.",
  sectionPrimaryGuest: "Primary guest identification",
  sectionAdultGuests: (count: number) =>
    `Adult guest registration cards (${count} ${count === 1 ? "adult" : "adults"})`,
  adultCardTitle: (index: number) =>
    index === 0 ? "Adult 1 · Primary Guest" : `Adult ${index + 1} · Accompanying Adult`,
  copyPrimaryContactAction: "Same contact & address as Adult 1",
  sectionPartyHeadcount: "Party headcount",
  sectionChildrenGuests: (count: number) =>
    `Accompanying children (${count} ${count === 1 ? "child" : "children"})`,
  childCardLabel: (index: number) => `Child ${index + 1} full name (optional)`,
  childAgePlaceholder: "Age / note (optional)",
  sectionArrivalAndKeys: "Arrival, parking & key handover",
  keyCardsBasedOnAdultsHint: (adults: number) =>
    `Auto-matched to ${adults} ${adults === 1 ? "adult" : "adults"} (adjustable if needed).`,
  fieldFullName: "Full legal name (as on ID / Passport)",
  fieldIdType: "ID document type",
  idTypes: {
    nic: "National ID (NIC)",
    passport: "Passport",
    driving_license: "Driver's License",
  } as Record<string, string>,
  fieldIdNumber: "ID / Passport number",
  fieldNationality: "Nationality / Country",
  fieldPassportExpiry: "Passport expiry date",
  fieldPhone: "Mobile / Contact number",
  fieldEmail: "Email address (optional)",
  fieldAddress: "Permanent residential address (optional)",
  fieldAdults: "Adults checking in",
  fieldChildren: "Children checking in",
  addCompanionAction: "Add accompanying guest",
  companionNamePlaceholder: "Full name",
  companionIdPlaceholder: "ID / Passport no. (optional)",
  companionChildLabel: "Child",
  fieldVehicle: "Vehicle license plate (optional)",
  fieldKeyCards: "Key cards encoded & issued",
  fieldNotes: "Front-desk / housekeeping notes (optional)",
  policyCheckboxLabel:
    "Government photo ID verified in person and guest acknowledged hotel policies (non-smoking, check-out time, and extra meal/incidental billing).",
  confirmCheckInButton: "Complete check-in & issue keys",
  checkingInButton: "Checking in…",
  checkInSuccessToast: (ref: string, room: string) => `${ref} checked in to Room ${room}.`,

  // Folio & Check-out modal
  folioModalTitle: (ref: string) => `In-Stay Folio & Charges · ${ref}`,
  folioModalSubtitle: "Add minibar, laundry, or extra services and mark any mid-stay payments collected.",
  checkOutModalTitle: (ref: string) => `Guest Check-Out & Settlement · ${ref}`,
  checkOutModalSubtitle: "Review extra dining, minibar, laundry, and extra services, collect balance due, and complete check-out.",
  receiptModalTitle: (ref: string) => `Final Stay & Folio Summary · ${ref}`,
  receiptModalSubtitle: "Completed guest registration details and settled folio statement.",

  categories: {
    minibar: "Minibar",
    laundry: "Laundry & Pressing",
    extra_service: "Extra Services",
  } as Record<string, string>,
  paymentMethods: {
    none: "No balance due",
    cash: "Cash (LKR)",
    card_pos: "Card / POS Terminal",
  } as Record<string, string>,

  sectionStayPackage: "1. Accommodation & meal package (Pre-paid)",
  sectionExtraDining: "2. Extra dining orders (Outside booking meal package)",
  sectionIncidentals: "3. Minibar, laundry & extra services",
  sectionSettlement: "4. Payment collection & check-out settlement",
  sectionRegistrationSummary: "Registered guest & stay details",

  packagePaidBadge: "Paid online",
  includedMealsSummary: (count: number, planLabel: string) =>
    `${count} ${count === 1 ? "dining order" : "dining orders"} covered by ${planLabel} (LKR 0 extra)`,
  noExtraDining: "No dining orders outside the booking's meal package.",
  activeDiningWarning: (count: number) =>
    `${count} dining ${count === 1 ? "order is" : "orders are"} still open in the kitchen (requested/preparing). Confirm with the restaurant before finalizing check-out.`,
  addCatalogHeading: "Quick-add from hotel price list",
  addCustomHeading: "Add custom charge",
  customLabelPlaceholder: "Item or service description",
  customPricePlaceholder: "Unit price (LKR)",
  customQtyLabel: "Qty",
  addChargeButton: "Add to folio",
  noIncidentalsYet: "No minibar, laundry, or extra service charges recorded.",
  markPaidToggle: "Paid",
  unpaidBadge: "Due at check-out",
  paidMidStayBadge: "Paid",

  fieldDiscountLKR: "Courtesy discount / waiver (LKR, optional)",
  fieldDiscountReason: "Discount / adjustment reason",
  fieldPaymentMethod: "Collection method at reception",
  fieldPaymentReference: "POS slip / receipt reference (optional)",
  fieldCheckoutNotes: "Check-out remarks (optional)",
  earlyCheckoutBanner: (todayIso: string, scheduledOut: string) =>
    `Early departure (${todayIso} before scheduled ${scheduledOut}): unused room nights from ${todayIso} onward will be released back to availability.`,
  confirmPaidCheckbox: (amount: string) =>
    `Confirm ${amount} has been collected from the guest and mark all folio charges as paid.`,
  confirmKeysCheckbox: "Room key card(s) returned and minibar/room check completed.",

  saveFolioButton: "Save folio changes",
  savingFolioButton: "Saving folio…",
  folioSavedToast: (ref: string) => `Folio updated for ${ref}.`,
  completeCheckOutButton: "Settle folio & complete check-out",
  checkingOutButton: "Completing check-out…",
  checkOutSuccessToast: (ref: string) => `${ref} checked out and folio settled.`,
  printReceiptButton: "Print folio receipt",
  closeButton: "Close",

  // Things the guest wants ready in the room
  roomRequests: "Room requests",
  otherRequest: "Other",
  requestLabel: "What the guest wants in the room",
  requestPlaceholder: "Such as 2 extra pillows",
  addRequest: "Add",
  removeRequest: (request: string) => `Remove ${request}`,
  requestFailed: "Could not save this request. Please try again.",
} as const;
