import { useCallback, useState, type ChangeEvent } from "react";
import { toast } from "react-toastify";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import type { Room } from "@/models/Room";
import type { Amenity, RoomData, RoomType } from "@/types/room";
import { ServerError } from "@/utils/errors";

/** Encapsulates room create/edit form state, photo uploads, validation, and Firestore persistence. */
export function useRoomEditor() {
  const [editing, setEditing] = useState<Room>();
  const [saving, setSaving] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(0);

  const openEditor = useCallback((room: Room) => setEditing(room), []);
  const closeEditor = useCallback(() => setEditing(undefined), []);

  const patchRoom = useCallback((change: Partial<RoomData>) => {
    setEditing((room) => room?.with(change));
  }, []);

  const selectRoomType = useCallback((type: RoomType, applyDefaults: boolean) => {
    setEditing((room) => room?.withType(type, applyDefaults));
  }, []);

  const applyDefaultAmenities = useCallback(() => {
    setEditing((room) => room?.withDefaultAmenities());
  }, []);

  const toggleAmenity = useCallback((amenity: Amenity, enabled: boolean) => {
    setEditing((room) => room?.withAmenity(amenity, enabled));
  }, []);

  const removePhoto = useCallback((url: string) => {
    setEditing((room) => room?.withoutPhoto(url));
  }, []);

  const addPhotos = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? []);
      event.target.value = ""; // Reset so re-selecting the same file still fires onChange.
      if (!editing || files.length === 0) return;

      const problem = editing.photoProblem(files, uploadingCount);
      if (problem) {
        toast.error(problem);
        return;
      }

      setUploadingCount((count) => count + files.length);
      const urls = await editing.uploadPhotos(files);
      setUploadingCount((count) => count - files.length);
      setEditing((room) => room?.withPhotos(urls));

      if (urls.length < files.length) toast.warning(ROOMS_TEXT.uploadFailed);
    },
    [editing, uploadingCount],
  );

  const submitRoom = useCallback(async () => {
    if (!editing || saving || uploadingCount > 0) return;
    if (editing.problem) {
      toast.error(editing.problem);
      return;
    }

    setSaving(true);
    try {
      await editing.save();
      toast.success(ROOMS_TEXT.saved);
      setEditing(undefined); // Live query reflects the saved room automatically.
    } catch (error) {
      toast.error(error instanceof ServerError ? error.message : ROOMS_TEXT.saveFailed);
    } finally {
      setSaving(false);
    }
  }, [editing, saving, uploadingCount]);

  return {
    editing,
    saving,
    uploadingCount,
    openEditor,
    closeEditor,
    patchRoom,
    selectRoomType,
    applyDefaultAmenities,
    toggleAmenity,
    addPhotos,
    removePhoto,
    submitRoom,
  };
}
