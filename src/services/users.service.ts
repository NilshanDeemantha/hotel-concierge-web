import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

/** Fetches only the public display `name` from a guest's Firestore user profile. */
export async function fetchGuestDisplayName(uid: string): Promise<string | undefined> {
  try {
    const snapshot = await getDoc(doc(db, "users", uid));
    const name = snapshot.get("name");
    return typeof name === "string" && name.trim().length > 0 ? name.trim() : undefined;
  } catch {
    return undefined;
  }
}
