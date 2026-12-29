import { doc, runTransaction, serverTimestamp, type QueryDocumentSnapshot } from "firebase/firestore";
import { COLLECTION_LIMITS, FRONT_DESK_LIMITS, VALIDATION_PATTERNS } from "@/constants/domain";
import { auth, db } from "@/lib/firebase";
import type {
  AdultGuestRegistration,
  BookingData,
  CheckInRegistration,
  CheckoutSettlement,
  ChildGuestRegistration,
  DayEntry,
  FolioCategory,
  FolioLineItem,
  FrontDeskPaymentMethod,
  GuestIdType,
} from "@/types/admin";
import { nightsBetween } from "@/utils/calendar";
import { ServerError } from "@/utils/errors";
import { Availability } from "./Availability";
import { Model } from "./Model";

const VALID_ID_TYPES: ReadonlySet<string> = new Set(["nic", "passport", "driving_license"]);
const VALID_FOLIO_CATEGORIES: ReadonlySet<string> = new Set(["minibar", "laundry", "extra_service"]);
const VALID_PAYMENT_METHODS: ReadonlySet<string> = new Set(["none", "cash", "card_pos"]);
const PASSPORT_EXPIRY_RE = /^20\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

function isValidCalendarDate(iso: string): boolean {
  if (!PASSPORT_EXPIRY_RE.test(iso)) return false;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const stringField = (snapshot: QueryDocumentSnapshot, key: string): string => {
  const value = snapshot.get(key);
  return typeof value === "string" ? value : "";
};

const numberField = (snapshot: QueryDocumentSnapshot, key: string): number => {
  const value = snapshot.get(key);
  return typeof value === "number" ? value : 0;
};

const asString = (value: unknown): string => (typeof value === "string" ? value : "");
const asNumber = (value: unknown): number => (typeof value === "number" && Number.isFinite(value) ? value : 0);
const asBool = (value: unknown): boolean => value === true;

function parseAdultGuest(raw: unknown, index: number): AdultGuestRegistration {
  const item = (raw ?? {}) as Record<string, unknown>;
  const rawIdType = asString(item.idType);
  return {
    id: asString(item.id) || `adult-${index + 1}`,
    fullName: asString(item.fullName),
    idType: VALID_ID_TYPES.has(rawIdType) ? (rawIdType as GuestIdType) : "nic",
    idNumber: asString(item.idNumber),
    nationality: asString(item.nationality),
    passportExpiry: asString(item.passportExpiry),
    phone: asString(item.phone),
    email: asString(item.email),
    address: asString(item.address),
  };
}

function parseChildGuest(raw: unknown, index: number): ChildGuestRegistration {
  const item = (raw ?? {}) as Record<string, unknown>;
  return {
    id: asString(item.id) || `child-${index + 1}`,
    fullName: asString(item.fullName),
    ageOrNote: asString(item.ageOrNote),
  };
}

function parseCheckInRegistration(raw: unknown): CheckInRegistration | null {
  if (!raw || typeof raw !== "object") return null;
  const reg = raw as Record<string, unknown>;
  const rawIdType = asString(reg.idType);
  const primaryIdType: GuestIdType = VALID_ID_TYPES.has(rawIdType) ? (rawIdType as GuestIdType) : "nic";

  const parsedAdults = Array.isArray(reg.adultGuests) ? reg.adultGuests.map(parseAdultGuest) : [];
  const fallbackPrimary: AdultGuestRegistration = {
    id: "adult-1",
    fullName: asString(reg.primaryGuestName),
    idType: primaryIdType,
    idNumber: asString(reg.idNumber),
    nationality: asString(reg.nationality),
    passportExpiry: asString(reg.passportExpiry),
    phone: asString(reg.phone),
    email: asString(reg.email),
    address: asString(reg.address),
  };
  const adultGuests = parsedAdults.length > 0 ? parsedAdults : [fallbackPrimary];
  const childGuests = Array.isArray(reg.childGuests) ? reg.childGuests.map(parseChildGuest) : [];

  return {
    primaryGuestName: asString(reg.primaryGuestName) || adultGuests[0].fullName,
    idType: primaryIdType,
    idNumber: asString(reg.idNumber) || adultGuests[0].idNumber,
    nationality: asString(reg.nationality) || adultGuests[0].nationality,
    passportExpiry: asString(reg.passportExpiry) || adultGuests[0].passportExpiry,
    phone: asString(reg.phone) || adultGuests[0].phone,
    email: asString(reg.email) || adultGuests[0].email,
    address: asString(reg.address) || adultGuests[0].address,
    vehicleNumber: asString(reg.vehicleNumber),
    adultsCount: Math.max(1, Math.round(asNumber(reg.adultsCount) || adultGuests.length || 1)),
    childrenCount: Math.max(0, Math.round(asNumber(reg.childrenCount))),
    adultGuests,
    childGuests,
    keyCardsIssued: Math.max(1, Math.round(asNumber(reg.keyCardsIssued) || 1)),
    notes: asString(reg.notes),
    policyAccepted: asBool(reg.policyAccepted),
  };
}

function parseFolioItem(raw: unknown, index: number): FolioLineItem {
  const item = (raw ?? {}) as Record<string, unknown>;
  const rawCat = asString(item.category);
  const rawMethod = asString(item.paymentMethod);
  const quantity = Math.max(1, Math.round(asNumber(item.quantity) || 1));
  const unitPriceLKR = Math.max(0, Math.round(asNumber(item.unitPriceLKR)));
  return {
    id: asString(item.id) || `folio-${index}`,
    category: VALID_FOLIO_CATEGORIES.has(rawCat) ? (rawCat as FolioCategory) : "minibar",
    code: asString(item.code),
    label: asString(item.label),
    quantity,
    unitPriceLKR,
    totalLKR: Math.max(0, Math.round(asNumber(item.totalLKR) || quantity * unitPriceLKR)),
    paid: asBool(item.paid),
    paymentMethod: VALID_PAYMENT_METHODS.has(rawMethod) ? (rawMethod as FrontDeskPaymentMethod) : "none",
    addedAt: asString(item.addedAt),
  };
}

function parseCheckoutSettlement(raw: unknown): CheckoutSettlement | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as Record<string, unknown>;
  const rawMethod = asString(s.paymentMethod);
  return {
    extraDiningLKR: Math.max(0, Math.round(asNumber(s.extraDiningLKR))),
    incidentalsLKR: Math.max(0, Math.round(asNumber(s.incidentalsLKR))),
    discountLKR: Math.max(0, Math.round(asNumber(s.discountLKR))),
    discountReason: asString(s.discountReason),
    totalExtrasLKR: Math.max(0, Math.round(asNumber(s.totalExtrasLKR))),
    paidMidStayLKR: Math.max(0, Math.round(asNumber(s.paidMidStayLKR))),
    collectedAtCheckoutLKR: Math.max(0, Math.round(asNumber(s.collectedAtCheckoutLKR))),
    paymentMethod: VALID_PAYMENT_METHODS.has(rawMethod) ? (rawMethod as FrontDeskPaymentMethod) : "none",
    paymentReference: asString(s.paymentReference),
    keysReturned: asBool(s.keysReturned),
    notes: asString(s.notes),
    allPaid: asBool(s.allPaid),
  };
}

function requireStaffUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new ServerError("Please sign in with a staff account to continue.");
  return uid;
}

function sanitizeAdultGuest(guest: AdultGuestRegistration, index: number, todayUtc: string): AdultGuestRegistration {
  const tag = index === 0 ? "Adult 1 (Primary Guest)" : `Adult ${index + 1}`;
  const fullName = guest.fullName.trim();
  const idNumber = guest.idNumber.trim();
  const nationality = guest.nationality.trim();
  const passportExpiry = guest.idType === "passport" ? guest.passportExpiry.trim() : "";
  const phone = guest.phone.trim();
  const email = guest.email.trim();
  const address = guest.address.trim();

  if (!fullName || fullName.length > FRONT_DESK_LIMITS.maxPrimaryNameChars) {
    throw new ServerError(`${tag}: Enter full legal name (1–80 characters).`);
  }
  if (!VALID_ID_TYPES.has(guest.idType)) {
    throw new ServerError(`${tag}: Choose a valid identification document type.`);
  }
  if (
    idNumber.length < FRONT_DESK_LIMITS.minIdNumberChars ||
    idNumber.length > FRONT_DESK_LIMITS.maxIdNumberChars
  ) {
    throw new ServerError(`${tag}: Enter a valid NIC or Passport number (2–32 characters).`);
  }
  if (
    nationality.length < FRONT_DESK_LIMITS.minNationalityChars ||
    nationality.length > FRONT_DESK_LIMITS.maxNationalityChars
  ) {
    throw new ServerError(`${tag}: Enter nationality or country.`);
  }
  if (guest.idType === "passport") {
    if (!isValidCalendarDate(passportExpiry)) {
      throw new ServerError(`${tag}: Enter a valid passport expiry date (YYYY-MM-DD).`);
    }
    if (passportExpiry < todayUtc) {
      throw new ServerError(`${tag}: Passport is expired. A valid unexpired passport is required.`);
    }
  }
  if (
    phone.length < FRONT_DESK_LIMITS.minPhoneChars ||
    phone.length > FRONT_DESK_LIMITS.maxPhoneChars
  ) {
    throw new ServerError(`${tag}: Enter a valid contact phone number (6–20 characters).`);
  }
  if (email.length > FRONT_DESK_LIMITS.maxEmailChars || (email && !email.includes("@"))) {
    throw new ServerError(`${tag}: Enter a valid email address or leave it blank.`);
  }
  if (address.length > FRONT_DESK_LIMITS.maxAddressChars) {
    throw new ServerError(`${tag}: Address must be at most 200 characters.`);
  }

  return {
    id: (guest.id.trim() || `adult-${index + 1}`).slice(0, 40),
    fullName,
    idType: guest.idType,
    idNumber,
    nationality,
    passportExpiry,
    phone,
    email,
    address,
  };
}

function sanitizeRegistration(input: CheckInRegistration): CheckInRegistration {
  const adultsCount = Math.round(input.adultsCount);
  const childrenCount = Math.round(input.childrenCount);
  const keyCardsIssued = Math.round(input.keyCardsIssued);
  const vehicleNumber = input.vehicleNumber.trim();
  const notes = input.notes.trim();

  if (
    adultsCount < 1 ||
    adultsCount > FRONT_DESK_LIMITS.maxAdultsCount ||
    childrenCount < 0 ||
    childrenCount > FRONT_DESK_LIMITS.maxChildrenCount
  ) {
    throw new ServerError("Enter a valid adult and child headcount.");
  }
  if (input.adultGuests.length !== adultsCount) {
    throw new ServerError(`Complete registration details for all ${adultsCount} adults.`);
  }

  const todayUtc = new Date().toISOString().slice(0, 10);
  const adultGuests = input.adultGuests.map((guest, idx) => sanitizeAdultGuest(guest, idx, todayUtc));

  const seenIds = new Set<string>();
  for (const guest of adultGuests) {
    const normalizedId = `${guest.idType}:${guest.idNumber.toUpperCase()}`;
    if (seenIds.has(normalizedId)) {
      throw new ServerError(`Duplicate ID/Passport number "${guest.idNumber}". Each adult must register their own ID.`);
    }
    seenIds.add(normalizedId);
  }

  if (vehicleNumber.length > FRONT_DESK_LIMITS.maxVehicleNumberChars) {
    throw new ServerError("Vehicle plate number must be at most 20 characters.");
  }
  if (
    keyCardsIssued < FRONT_DESK_LIMITS.minKeyCards ||
    keyCardsIssued > FRONT_DESK_LIMITS.maxKeyCards
  ) {
    throw new ServerError(`Key cards issued must be between 1 and ${FRONT_DESK_LIMITS.maxKeyCards}.`);
  }
  if (notes.length > FRONT_DESK_LIMITS.maxNotesChars) {
    throw new ServerError("Front-desk notes must be at most 300 characters.");
  }
  if (!input.policyAccepted) {
    throw new ServerError("Confirm photo ID verification and hotel policy acknowledgment before checking in.");
  }

  const childGuests: ChildGuestRegistration[] = input.childGuests
    .slice(0, childrenCount)
    .filter((c) => c.fullName.trim().length > 0 || c.ageOrNote.trim().length > 0)
    .map((c, idx) => ({
      id: (c.id.trim() || `child-${idx + 1}`).slice(0, 40),
      fullName: c.fullName.trim().slice(0, FRONT_DESK_LIMITS.maxPrimaryNameChars),
      ageOrNote: c.ageOrNote.trim().slice(0, 40),
    }));

  const primary = adultGuests[0];
  return {
    primaryGuestName: primary.fullName,
    idType: primary.idType,
    idNumber: primary.idNumber,
    nationality: primary.nationality,
    passportExpiry: primary.passportExpiry,
    phone: primary.phone,
    email: primary.email,
    address: primary.address,
    vehicleNumber,
    adultsCount,
    childrenCount,
    adultGuests,
    childGuests,
    keyCardsIssued,
    notes,
    policyAccepted: true,
  };
}

function sanitizeFolioItems(items: FolioLineItem[]): FolioLineItem[] {
  if (items.length > FRONT_DESK_LIMITS.maxFolioItems) {
    throw new ServerError(`A folio can hold at most ${FRONT_DESK_LIMITS.maxFolioItems} line items.`);
  }
  return items.map((item, idx) => {
    const label = item.label.trim();
    if (!label || label.length > FRONT_DESK_LIMITS.maxItemLabelChars) {
      throw new ServerError("Every folio charge must have a description (1–80 characters).");
    }
    if (!VALID_FOLIO_CATEGORIES.has(item.category)) {
      throw new ServerError("Invalid folio charge category.");
    }
    const quantity = Math.round(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > FRONT_DESK_LIMITS.maxItemQuantity) {
      throw new ServerError(`Quantity for "${label}" must be between 1 and ${FRONT_DESK_LIMITS.maxItemQuantity}.`);
    }
    const unitPriceLKR = Math.round(item.unitPriceLKR);
    if (!Number.isInteger(unitPriceLKR) || unitPriceLKR < 0 || unitPriceLKR > FRONT_DESK_LIMITS.maxItemUnitPriceLKR) {
      throw new ServerError(`Unit price for "${label}" must be a whole rupee amount.`);
    }
    const paid = Boolean(item.paid);
    const paymentMethod: FrontDeskPaymentMethod = paid
      ? item.paymentMethod === "card_pos"
        ? "card_pos"
        : "cash"
      : "none";
    return {
      id: item.id.trim() || `item-${idx + 1}`,
      category: item.category,
      code: item.code.trim().slice(0, 40),
      label,
      quantity,
      unitPriceLKR,
      totalLKR: quantity * unitPriceLKR,
      paid,
      paymentMethod,
      addedAt: item.addedAt || new Date().toISOString(),
    };
  });
}

function sanitizeSettledDiningIds(ids: string[]): string[] {
  return [...new Set(ids.map((id) => id.trim()).filter(Boolean))].slice(0, FRONT_DESK_LIMITS.maxFolioItems);
}

/**
 * One booking created through Xenia.
 * Front-desk admins may check guests in, manage incidental folios, and settle check-outs directly via Firestore transactions.
 */
export class Booking extends Model<BookingData> {
  static collection = "bookings";
  static limit: number = COLLECTION_LIMITS.bookings;

  readonly data: BookingData;

  constructor(data: BookingData) {
    super(data);
    this.data = data;
  }

  static fromSnapshot(snapshot: QueryDocumentSnapshot): Booking {
    const rawFolio: unknown[] = Array.isArray(snapshot.get("folioItems")) ? snapshot.get("folioItems") : [];
    const rawSettledDining: unknown[] = Array.isArray(snapshot.get("settledDiningIds"))
      ? snapshot.get("settledDiningIds")
      : [];
    const rawRequests: unknown[] = Array.isArray(snapshot.get("roomRequests")) ? snapshot.get("roomRequests") : [];
    return new Booking({
      id: snapshot.id,
      reference: stringField(snapshot, "reference"),
      status: stringField(snapshot, "status"),
      uid: stringField(snapshot, "uid"),
      roomId: stringField(snapshot, "roomId"),
      guestName: stringField(snapshot, "guestName"),
      roomNumber: stringField(snapshot, "roomNumber"),
      roomName: stringField(snapshot, "roomName"),
      roomType: stringField(snapshot, "roomType"),
      mealPlan: stringField(snapshot, "mealPlan"),
      checkIn: stringField(snapshot, "checkIn"),
      checkOut: stringField(snapshot, "checkOut"),
      nights: numberField(snapshot, "nights"),
      adults: numberField(snapshot, "adults") || 1,
      children: numberField(snapshot, "children"),
      roomRequests: rawRequests.map(asString).filter(Boolean),
      totalLKR: numberField(snapshot, "totalLKR"),
      paymentDeadline: Model.toDate(snapshot.get("paymentDeadline")),
      paidAt: Model.toDate(snapshot.get("paidAt")),
      cancelReason: stringField(snapshot, "cancelReason"),
      refundStatus: stringField(snapshot, "refundStatus"),
      refundLKR: numberField(snapshot, "refundLKR"),
      refundPercent: numberField(snapshot, "refundPercent"),
      checkInRegistration: parseCheckInRegistration(snapshot.get("checkInRegistration")),
      checkedInAt: Model.toDate(snapshot.get("checkedInAt")),
      checkedInBy: stringField(snapshot, "checkedInBy"),
      folioItems: rawFolio.map(parseFolioItem),
      settledDiningIds: rawSettledDining.map(asString).filter(Boolean),
      checkoutSettlement: parseCheckoutSettlement(snapshot.get("checkoutSettlement")),
      checkedOutAt: Model.toDate(snapshot.get("checkedOutAt")),
      checkedOutBy: stringField(snapshot, "checkedOutBy"),
      actualCheckOutDate: stringField(snapshot, "actualCheckOutDate"),
      createdAt: Model.toDate(snapshot.get("createdAt")),
    });
  }

  /** In-house & awaiting-payment stays first, then upcoming confirmed by soonest check-in, checked-out & cancelled last. */
  static soonestFirst(a: Booking, b: Booking): number {
    const rank = (booking: Booking) => {
      switch (booking.data.status) {
        case "checked_in":
          return 0;
        case "payment_pending":
          return 1;
        case "confirmed":
          return 2;
        case "checked_out":
          return 3;
        default:
          return 4;
      }
    };
    return rank(a) - rank(b) || a.data.checkIn.localeCompare(b.data.checkIn);
  }

  /** Completes front-desk guest registration (all adults' NIC/Passport cards) and transitions `confirmed` -> `checked_in`. */
  static async checkIn(bookingId: string, registration: CheckInRegistration): Promise<void> {
    const adminUid = requireStaffUid();
    const cleanReg = sanitizeRegistration(registration);
    const ref = doc(db, Booking.collection, bookingId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new ServerError("This booking could not be found.");
      const status = snap.get("status");
      if (status !== "confirmed") {
        throw new ServerError("Only confirmed bookings can be checked in.");
      }
      const existingFolio: unknown[] = Array.isArray(snap.get("folioItems")) ? snap.get("folioItems") : [];
      const existingSettled: unknown[] = Array.isArray(snap.get("settledDiningIds"))
        ? snap.get("settledDiningIds")
        : [];
      tx.update(ref, {
        status: "checked_in",
        checkInRegistration: cleanReg,
        checkedInAt: serverTimestamp(),
        checkedInBy: adminUid,
        folioItems: existingFolio,
        settledDiningIds: existingSettled,
        updatedAt: serverTimestamp(),
      });
    });
  }

  /** Saves mid-stay incidental charges (minibar, laundry, extra services) and mid-stay payment statuses. */
  static async saveFolio(
    bookingId: string,
    folioItems: FolioLineItem[],
    settledDiningIds: string[],
  ): Promise<void> {
    requireStaffUid();
    const cleanItems = sanitizeFolioItems(folioItems);
    const cleanDiningIds = sanitizeSettledDiningIds(settledDiningIds);
    const ref = doc(db, Booking.collection, bookingId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new ServerError("This booking could not be found.");
      if (snap.get("status") !== "checked_in") {
        throw new ServerError("Folio charges can only be edited while the guest is checked in.");
      }
      tx.update(ref, {
        folioItems: cleanItems,
        settledDiningIds: cleanDiningIds,
        updatedAt: serverTimestamp(),
      });
    });
  }

  /**
   * Saves minibar, laundry, and room-service charges from the `/rms` Room Service portal.
   * Preserves any items already marked `paid` at reception untouched and writes only `folioItems` + `updatedAt`
   * (matching `validRoomServiceFolioUpdate` in `firestore.rules`).
   */
  static async saveRoomServiceCharges(bookingId: string, draftUnpaidItems: FolioLineItem[]): Promise<void> {
    requireStaffUid();
    const cleanUnpaid = sanitizeFolioItems(
      draftUnpaidItems
        .filter((item) => !item.paid)
        .map((item) => ({ ...item, paid: false, paymentMethod: "none" as const })),
    );
    const ref = doc(db, Booking.collection, bookingId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new ServerError("This booking could not be found.");
      if (snap.get("status") !== "checked_in") {
        throw new ServerError("Room service & minibar charges can only be updated while the guest is checked in.");
      }
      const existingRaw: unknown[] = Array.isArray(snap.get("folioItems")) ? snap.get("folioItems") : [];
      const lockedPaidItems = existingRaw.map(parseFolioItem).filter((item) => item.paid);
      const mergedItems = sanitizeFolioItems([...lockedPaidItems, ...cleanUnpaid]);

      tx.update(ref, {
        folioItems: mergedItems,
        updatedAt: serverTimestamp(),
      });
    });
  }

  /**
   * Settles all extra dining & incidental charges to zero balance, transitions the stay to `checked_out`,
   * and frees any unused future room nights on early check-out in the same atomic Firestore transaction.
   */
  static async checkOut(
    bookingId: string,
    params: {
      folioItems: FolioLineItem[];
      extraDiningOrderIds: string[];
      alreadySettledDiningIds: string[];
      extraDiningLKR: number;
      alreadyPaidDiningLKR: number;
      discountLKR: number;
      discountReason: string;
      paymentMethod: FrontDeskPaymentMethod;
      paymentReference: string;
      keysReturned: boolean;
      paymentConfirmed: boolean;
      notes: string;
      todayIso: string;
    },
  ): Promise<void> {
    const adminUid = requireStaffUid();
    if (!params.keysReturned) {
      throw new ServerError("Confirm that room key cards were returned and the room was checked.");
    }
    if (!VALIDATION_PATTERNS.isoDate.test(params.todayIso)) {
      throw new ServerError("Invalid check-out date.");
    }

    const preItems = sanitizeFolioItems(params.folioItems);
    const incidentalsLKR = preItems.reduce((sum, item) => sum + item.totalLKR, 0);
    const paidIncidentalsMidStayLKR = preItems
      .filter((item) => item.paid)
      .reduce((sum, item) => sum + item.totalLKR, 0);
    const extraDiningLKR = Math.max(0, Math.round(params.extraDiningLKR));
    const paidDiningMidStayLKR = Math.max(0, Math.round(params.alreadyPaidDiningLKR));
    const grossExtrasLKR = extraDiningLKR + incidentalsLKR;
    const rawPaidMidStayLKR = paidIncidentalsMidStayLKR + paidDiningMidStayLKR;
    const maxAllowedDiscountLKR = Math.max(0, grossExtrasLKR - rawPaidMidStayLKR);
    const discountLKR = Math.max(0, Math.round(params.discountLKR));

    if (discountLKR > grossExtrasLKR) {
      throw new ServerError("Courtesy discount cannot exceed the total extra charges.");
    }
    if (discountLKR > maxAllowedDiscountLKR) {
      throw new ServerError("Courtesy discount cannot exceed the remaining unpaid balance.");
    }
    const discountReason = params.discountReason.trim().slice(0, FRONT_DESK_LIMITS.maxDiscountReasonChars);
    if (discountLKR > 0 && !discountReason) {
      throw new ServerError("Enter a brief reason for the courtesy discount or waiver.");
    }

    const totalExtrasLKR = grossExtrasLKR - discountLKR;
    const paidMidStayLKR = Math.min(totalExtrasLKR, rawPaidMidStayLKR);
    const collectedAtCheckoutLKR = totalExtrasLKR - paidMidStayLKR;

    if (collectedAtCheckoutLKR > 0) {
      if (params.paymentMethod !== "cash" && params.paymentMethod !== "card_pos") {
        throw new ServerError("Select how the remaining balance was collected (Cash or Card / POS).");
      }
      if (!params.paymentConfirmed) {
        throw new ServerError("Confirm that the balance due has been collected from the guest.");
      }
    }

    const finalMethod: FrontDeskPaymentMethod =
      collectedAtCheckoutLKR > 0 ? params.paymentMethod : "none";

    const settledItems: FolioLineItem[] = preItems.map((item) =>
      item.paid
        ? item
        : {
            ...item,
            paid: true,
            paymentMethod: finalMethod === "none" ? "cash" : finalMethod,
          },
    );
    const allSettledDiningIds = sanitizeSettledDiningIds([
      ...params.alreadySettledDiningIds,
      ...params.extraDiningOrderIds,
    ]);

    const settlement: CheckoutSettlement = {
      extraDiningLKR,
      incidentalsLKR,
      discountLKR,
      discountReason,
      totalExtrasLKR,
      paidMidStayLKR,
      collectedAtCheckoutLKR,
      paymentMethod: finalMethod,
      paymentReference: params.paymentReference.trim().slice(0, FRONT_DESK_LIMITS.maxPaymentRefChars),
      keysReturned: true,
      notes: params.notes.trim().slice(0, FRONT_DESK_LIMITS.maxNotesChars),
      allPaid: true,
    };

    const bookingRef = doc(db, Booking.collection, bookingId);

    await runTransaction(db, async (tx) => {
      const bookingSnap = await tx.get(bookingRef);
      if (!bookingSnap.exists()) throw new ServerError("This booking could not be found.");
      if (bookingSnap.get("status") !== "checked_in") {
        throw new ServerError("Only checked-in stays can be checked out.");
      }

      const roomId = asString(bookingSnap.get("roomId"));
      const checkIn = asString(bookingSnap.get("checkIn"));
      const checkOut = asString(bookingSnap.get("checkOut"));
      const bookingReference = asString(bookingSnap.get("reference"));

      const releaseStart = params.todayIso > checkIn ? params.todayIso : checkIn;
      const unusedNights =
        roomId && checkOut && releaseStart < checkOut ? nightsBetween(releaseStart, checkOut) : [];
      const months = [...new Set(unusedNights.map((night) => night.slice(0, 7)))];
      const availabilityRefs = months.map((month) =>
        doc(db, Availability.collection, Availability.idFor(roomId, month)),
      );

      // Firestore transactions require all reads before any writes.
      const roomExistsSnap =
        availabilityRefs.length > 0 && roomId ? await tx.get(doc(db, "rooms", roomId)) : null;
      const availabilitySnaps =
        availabilityRefs.length > 0 && roomExistsSnap?.exists()
          ? await Promise.all(availabilityRefs.map((ref) => tx.get(ref)))
          : [];

      tx.update(bookingRef, {
        status: "checked_out",
        folioItems: settledItems,
        settledDiningIds: allSettledDiningIds,
        checkoutSettlement: settlement,
        checkedOutAt: serverTimestamp(),
        checkedOutBy: adminUid,
        actualCheckOutDate: params.todayIso,
        updatedAt: serverTimestamp(),
      });

      availabilitySnaps.forEach((availSnap, idx) => {
        if (!availSnap.exists()) return;
        const month = months[idx];
        const rawDays = (availSnap.get("days") ?? {}) as Record<string, DayEntry & { bookingId?: string }>;
        const nextDays: Record<string, DayEntry & { bookingId?: string }> = { ...rawDays };
        let changed = false;

        for (const night of unusedNights.filter((n) => n.startsWith(month))) {
          const day = night.slice(8);
          const entry = nextDays[day];
          if (!entry) continue;
          const ownsById = entry.bookingId === bookingId;
          const ownsByRef = Boolean(bookingReference && entry.note?.includes(bookingReference));
          if (ownsById || ownsByRef) {
            delete nextDays[day];
            changed = true;
          }
        }

        if (changed) {
          tx.set(availabilityRefs[idx], {
            roomId,
            month,
            days: nextDays,
            createdAt: availSnap.get("createdAt") ?? serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    });
  }

  toData(): BookingData {
    return this.data;
  }
}
