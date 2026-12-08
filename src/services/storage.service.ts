import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/lib/firebase";

/**
 * Uploads room photo files to `rooms/<roomId>/` in Firebase Storage.
 * Returns the download URLs for every file that uploaded successfully.
 */
// Note: removed or unsaved photos remain in Storage until a background cleanup sweep is introduced.
export async function uploadRoomPhotos(roomId: string, files: File[]): Promise<string[]> {
  const results = await Promise.allSettled(
    files.map(async (file) => {
      const extension = file.name.split(".").pop()?.replace(/[^A-Za-z0-9]/g, "").slice(0, 5) || "jpg";
      const fileRef = ref(storage, `rooms/${roomId}/${crypto.randomUUID()}.${extension}`);
      await uploadBytes(fileRef, file, { contentType: file.type });
      return getDownloadURL(fileRef);
    }),
  );

  return results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));
}
