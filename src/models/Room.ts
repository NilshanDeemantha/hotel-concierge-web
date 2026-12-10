import { collection, doc, getDocs, limit, query, where, type QueryDocumentSnapshot } from "firebase/firestore";
import {
  AMENITIES,
  calculateDiscountedPrice,
  COLLECTION_LIMITS,
  getDefaultAmenitiesForRoomType,
  getDefaultBoardSupplementsForRoomType,
  getDefaultDiscountForRoomType,
  getDefaultMaxGuestsForRoomType,
  ROOM_LIMITS,
  ROOM_TYPES,
} from "@/constants/domain";
import { ROOM_PHOTO_MESSAGES, ROOM_VALIDATION_MESSAGES, ROOMS_TEXT } from "@/content/admin/rooms";
import { db } from "@/lib/firebase";
import { uploadRoomPhotos } from "@/services/storage.service";
import type { Amenity, RoomData, RoomType } from "@/types/room";
import { ServerError } from "@/utils/errors";
import {
  validateRoom,
  validateRoomBoardPrices,
  validateRoomDiscount,
  validateRoomMaxGuests,
  validateRoomPhotos,
  validateRoomTimes,
} from "@/utils/validation";
import { Model } from "./Model";

/**
 * A hotel room in the `rooms` collection.
 * Immutable: every edit method returns a new Room instance.
 */
export class Room extends Model<RoomData> {
  static collection = "rooms";
  static limit: number = COLLECTION_LIMITS.rooms;
  static writable = true;

  readonly number: string;
  readonly name: string;
  readonly type: RoomType;
  readonly amenities: Amenity[];
  readonly price: number;
  readonly discountPercent: number;
  readonly discountedPrice: number;
  readonly halfBoardMealPrice: number;
  readonly fullBoardMealPrice: number;
  readonly halfBoardPrice: number;
  readonly fullBoardPrice: number;
  readonly maxGuests: number;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly notice: string;
  readonly photos: string[];
  readonly active: boolean;

  constructor(data: RoomData) {
    super(data);
    this.number = data.number;
    this.name = data.name;
    this.type = data.type;
    this.amenities = data.amenities;
    this.price = data.price;
    this.discountPercent = data.discountPercent;
    this.discountedPrice = calculateDiscountedPrice(data.price, data.discountPercent);
    this.halfBoardMealPrice = data.halfBoardMealPrice;
    this.fullBoardMealPrice = data.fullBoardMealPrice;
    this.halfBoardPrice = this.discountedPrice + Math.max(0, data.halfBoardMealPrice);
    this.fullBoardPrice = this.discountedPrice + Math.max(0, data.fullBoardMealPrice);
    this.maxGuests = data.maxGuests;
    this.checkIn = data.checkIn;
    this.checkOut = data.checkOut;
    this.notice = data.notice;
    this.photos = data.photos;
    this.active = data.active;
  }

  /** Creates a blank room with a pre-generated Firestore ID and default amenities, discount, capacity & meal rates. */
  static create(type: RoomType = ROOM_TYPES[0]): Room {
    const boardDefaults = getDefaultBoardSupplementsForRoomType(type);
    return new Room({
      id: doc(collection(db, Room.collection)).id,
      number: "",
      name: "",
      type,
      amenities: getDefaultAmenitiesForRoomType(type),
      price: 0,
      discountPercent: getDefaultDiscountForRoomType(type),
      discountedPrice: 0,
      halfBoardMealPrice: boardDefaults.halfBoardMealPrice,
      fullBoardMealPrice: boardDefaults.fullBoardMealPrice,
      halfBoardPrice: boardDefaults.halfBoardMealPrice,
      fullBoardPrice: boardDefaults.fullBoardMealPrice,
      maxGuests: getDefaultMaxGuestsForRoomType(type),
      checkIn: ROOM_LIMITS.defaultCheckIn,
      checkOut: ROOM_LIMITS.defaultCheckOut,
      notice: "",
      photos: [],
      active: true,
    });
  }

  /** Public query for active rooms shown on the guest homepage (matches firestore.rules). */
  static activeListQuery() {
    return query(collection(db, Room.collection), where("active", "==", true), limit(Room.limit));
  }

  /** Numeric comparator by room number (e.g. room "2" precedes "10"). */
  static byNumber(a: Room, b: Room): number {
    return a.number.localeCompare(b.number, undefined, { numeric: true });
  }

  /** Hydrates a Room from a Firestore snapshot, providing safe defaults for legacy documents. */
  static fromSnapshot(snapshot: QueryDocumentSnapshot): Room {
    const type = snapshot.get("type") as RoomType;
    const price = snapshot.get("price") ?? 0;
    const discountPercent = snapshot.get("discountPercent") ?? 0;
    const discountedPrice = calculateDiscountedPrice(price, discountPercent);
    const halfBoardMealPrice = snapshot.get("halfBoardMealPrice") ?? 0;
    const fullBoardMealPrice = snapshot.get("fullBoardMealPrice") ?? 0;
    const storedMaxGuests = snapshot.get("maxGuests");
    const maxGuests =
      typeof storedMaxGuests === "number" && Number.isInteger(storedMaxGuests) && storedMaxGuests > 0
        ? storedMaxGuests
        : getDefaultMaxGuestsForRoomType(type);
    return new Room({
      id: snapshot.id,
      number: snapshot.get("number"),
      name: snapshot.get("name") ?? "",
      type,
      amenities: snapshot.get("amenities") ?? [],
      price,
      discountPercent,
      discountedPrice,
      halfBoardMealPrice,
      fullBoardMealPrice,
      halfBoardPrice: discountedPrice + halfBoardMealPrice,
      fullBoardPrice: discountedPrice + fullBoardMealPrice,
      maxGuests,
      checkIn: snapshot.get("checkIn") ?? ROOM_LIMITS.defaultCheckIn,
      checkOut: snapshot.get("checkOut") ?? ROOM_LIMITS.defaultCheckOut,
      notice: snapshot.get("notice") ?? "",
      photos: snapshot.get("photos") ?? [],
      active: snapshot.get("active") ?? true,
    });
  }

  toData(): RoomData {
    const {
      id,
      number,
      name,
      type,
      amenities,
      price,
      discountPercent,
      discountedPrice,
      halfBoardMealPrice,
      fullBoardMealPrice,
      halfBoardPrice,
      fullBoardPrice,
      maxGuests,
      checkIn,
      checkOut,
      notice,
      photos,
      active,
    } = this;
    return {
      id,
      number,
      name,
      type,
      amenities,
      price,
      discountPercent,
      discountedPrice,
      halfBoardMealPrice,
      fullBoardMealPrice,
      halfBoardPrice,
      fullBoardPrice,
      maxGuests,
      checkIn,
      checkOut,
      notice,
      photos,
      active,
    };
  }

  get capacityLabel(): string {
    return `Up to ${this.maxGuests} ${this.maxGuests === 1 ? "guest" : "guests"}`;
  }

  get hasDiscount(): boolean {
    return (
      this.price > 0 &&
      this.discountPercent >= ROOM_LIMITS.minDiscountPercent &&
      this.discountPercent <= ROOM_LIMITS.maxDiscountPercent &&
      this.discountedPrice > 0 &&
      this.discountedPrice < this.price
    );
  }

  get effectivePrice(): number {
    return this.hasDiscount ? this.discountedPrice : this.price;
  }

  get hasHalfBoard(): boolean {
    return this.effectivePrice > 0 && this.halfBoardMealPrice > 0;
  }

  get hasFullBoard(): boolean {
    return this.effectivePrice > 0 && this.fullBoardMealPrice > 0;
  }

  get effectiveHalfBoardPrice(): number {
    return this.effectivePrice + Math.max(0, this.halfBoardMealPrice);
  }

  get effectiveFullBoardPrice(): number {
    return this.effectivePrice + Math.max(0, this.fullBoardMealPrice);
  }

  get savingsAmount(): number {
    return this.hasDiscount ? this.price - this.discountedPrice : 0;
  }

  get displayNumber(): string {
    return `Room ${this.number}`;
  }

  get title(): string {
    return this.name || this.displayNumber;
  }

  get firstPhoto(): string | undefined {
    return this.photos[0];
  }

  has(amenity: Amenity): boolean {
    return this.amenities.includes(amenity);
  }

  /** Toggles an amenity while preserving the canonical AMENITIES display order. */
  withAmenity(amenity: Amenity, enabled: boolean): Room {
    return this.with({
      amenities: AMENITIES.filter((item) => (item === amenity ? enabled : this.has(item))),
    });
  }

  /** Changes room type and optionally resets checked amenities, discount, capacity & meal-plan rates to defaults. */
  withType(type: RoomType, applyDefaults = false): Room {
    if (!applyDefaults) return this.with({ type });
    const boardDefaults = getDefaultBoardSupplementsForRoomType(type);
    return this.with({
      type,
      amenities: getDefaultAmenitiesForRoomType(type),
      discountPercent: getDefaultDiscountForRoomType(type),
      halfBoardMealPrice: boardDefaults.halfBoardMealPrice,
      fullBoardMealPrice: boardDefaults.fullBoardMealPrice,
      maxGuests: getDefaultMaxGuestsForRoomType(type),
    });
  }

  /** Replaces checked amenities with the canonical defaults for the given (or current) room type. */
  withDefaultAmenities(type: RoomType = this.type): Room {
    return this.with({ amenities: getDefaultAmenitiesForRoomType(type) });
  }

  canAddPhotos(uploadingCount = 0): boolean {
    return this.photos.length + uploadingCount < ROOM_LIMITS.maxPhotos;
  }

  photoProblem(files: File[], uploadingCount = 0): string {
    const code = validateRoomPhotos(files, this.photos.length, uploadingCount);
    return code ? ROOM_PHOTO_MESSAGES[code] : "";
  }

  uploadPhotos(files: File[]): Promise<string[]> {
    return uploadRoomPhotos(this.id, files);
  }

  withPhotos(urls: string[]): Room {
    return this.with({ photos: [...this.photos, ...urls] });
  }

  withoutPhoto(url: string): Room {
    return this.with({ photos: this.photos.filter((photo) => photo !== url) });
  }

  get discountProblem(): string {
    const code = validateRoomDiscount(this.discountPercent);
    return code ? ROOM_VALIDATION_MESSAGES[code] : "";
  }

  get boardPricesProblem(): string {
    const code = validateRoomBoardPrices(this.halfBoardMealPrice, this.fullBoardMealPrice);
    return code ? ROOM_VALIDATION_MESSAGES[code] : "";
  }

  get maxGuestsProblem(): string {
    const code = validateRoomMaxGuests(this.maxGuests);
    return code ? ROOM_VALIDATION_MESSAGES[code] : "";
  }

  get timesProblem(): string {
    const code = validateRoomTimes(this.checkIn, this.checkOut);
    return code ? ROOM_VALIDATION_MESSAGES[code] : "";
  }

  get problem(): string {
    const code = validateRoom(this.toData());
    return code ? ROOM_VALIDATION_MESSAGES[code] : "";
  }

  protected override dataToSave(): Omit<RoomData, "id"> {
    return {
      ...super.dataToSave(),
      name: this.name.trim(),
      notice: this.notice.trim(),
    };
  }

  override async save(): Promise<void> {
    if (this.problem) throw new ServerError(this.problem);
    const existing = await getDocs(query(collection(db, Room.collection), where("number", "==", this.number)));
    if (existing.docs.some((docSnap) => docSnap.id !== this.id)) {
      throw new ServerError(ROOMS_TEXT.numberTaken);
    }
    await super.save();
  }
}
