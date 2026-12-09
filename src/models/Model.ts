import {
  collection,
  doc,
  getDoc,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  type QueryConstraint,
} from "firebase/firestore";
import { COLLECTION_LIMITS } from "@/constants/domain";
import { db } from "@/lib/firebase";

/**
 * Shared base class for immutable Firestore-backed domain models.
 * `with()` returns a new instance so models can live directly in React state.
 */
export abstract class Model<Data extends { id: string }> {
  /** The Firestore collection name. */
  static collection = "";
  /** Maximum documents fetched in a single list query. */
  static limit: number = COLLECTION_LIMITS.conversations;
  /** Whether the browser may write directly to this collection (must align with firestore.rules). */
  static writable = false;

  readonly id: string;

  constructor(data: Data) {
    this.id = data.id;
  }

  /** Plain serializable snapshot of the entity's fields. */
  abstract toData(): Data;

  /** Returns a copy of this model with the supplied field changes applied. */
  with(change: Partial<Data>): this {
    const Same = this.constructor as new (data: Data) => this;
    return new Same({ ...this.toData(), ...change });
  }

  /** Builds a capped Firestore query over this model's collection. */
  static listQuery(...constraints: QueryConstraint[]) {
    return query(collection(db, this.collection), ...constraints, limit(this.limit));
  }

  /** Converts a Firestore Timestamp to a Date, returning null while a serverTimestamp is pending. */
  static toDate(value: unknown): Date | null {
    return value instanceof Timestamp ? value.toDate() : null;
  }

  /** Payload persisted to Firestore (excludes `id`, which is the document key). */
  protected dataToSave(): Omit<Data, "id"> {
    const copy = { ...this.toData() } as Partial<Data>;
    delete copy.id;
    return copy as Omit<Data, "id">;
  }

  /** Creates or updates this document in Firestore. Rejects when `writable` is false or rules deny. */
  async save(): Promise<void> {
    const { writable, collection: name } = this.constructor as typeof Model;
    if (!writable) throw new Error(`${this.constructor.name} cannot be saved from the browser.`);
    const ref = doc(db, name, this.id);
    const exists = (await getDoc(ref)).exists();
    await setDoc(
      ref,
      {
        ...this.dataToSave(),
        updatedAt: serverTimestamp(),
        ...(exists ? {} : { createdAt: serverTimestamp() }),
      },
      { merge: true },
    );
  }
}
