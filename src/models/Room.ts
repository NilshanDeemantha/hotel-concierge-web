import { collection, doc, getDocs, query, where, type QueryDocumentSnapshot } from "firebase/firestore";
import {
  AMENITIES,
  COLLECTION_LIMITS,
  getDefaultAmenitiesForRoomType,
  ROOM_LIMITS,
  ROOM_TYPES,
} from "@/constants/domain";
import { ROOM_PHOTO_MESSAGES, ROOM_VALIDATION_MESSAGES, ROOMS_TEXT } from "@/content/admin/rooms";
import { db } from "@/lib/firebase";
import { uploadRoomPhotos } from "@/services/storage.service";
import type { Amenity, RoomData, RoomType } from "@/types/room";
import { ServerError } from "@/utils/errors";
import { validateRoom, validateRoomPhotos, validateRoomTimes } from "@/utils/validation";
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
    this.checkIn = data.checkIn;
    this.checkOut = data.checkOut;
    this.notice = data.notice;
    this.photos = data.photos;
    this.active = data.active;
  }

  /** Creates a blank room with a pre-generated Firestore ID and default amenities for its room type. */
  static create(type: RoomType = ROOM_TYPES[0]): Room {
    return new Room({
      id: doc(collection(db, Room.collection)).id,
      number: "",
      name: "",
      type,
      amenities: getDefaultAmenitiesForRoomType(type),
      price: 0,
      checkIn: ROOM_LIMITS.defaultCheckIn,
      checkOut: ROOM_LIMITS.defaultCheckOut,
      notice: "",
      photos: [],
      active: true,
    });
  }

  /** Numeric comparator by room number (e.g. room "2" precedes "10"). */
  static byNumber(a: Room, b: Room): number {
    return a.number.localeCompare(b.number, undefined, { numeric: true });
  }

  /** Hydrates a Room from a Firestore snapshot, providing safe defaults for legacy documents. */
  static fromSnapshot(snapshot: QueryDocumentSnapshot): Room {
    return new Room({
      id: snapshot.id,
      number: snapshot.get("number"),
      name: snapshot.get("name") ?? "",
      type: snapshot.get("type"),
      amenities: snapshot.get("amenities") ?? [],
      price: snapshot.get("price") ?? 0,
      checkIn: snapshot.get("checkIn") ?? ROOM_LIMITS.defaultCheckIn,
      checkOut: snapshot.get("checkOut") ?? ROOM_LIMITS.defaultCheckOut,
      notice: snapshot.get("notice") ?? "",
      photos: snapshot.get("photos") ?? [],
      active: snapshot.get("active") ?? true,
    });
  }

  toData(): RoomData {
    const { id, number, name, type, amenities, price, checkIn, checkOut, notice, photos, active } = this;
    return { id, number, name, type, amenities, price, checkIn, checkOut, notice, photos, active };
  }

  get title(): string {
    return this.name || this.type;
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

  /** Changes room type and optionally resets checked amenities to that type's enum defaults. */
  withType(type: RoomType, applyDefaults = false): Room {
    return this.with(applyDefaults ? { type, amenities: getDefaultAmenitiesForRoomType(type) } : { type });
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
