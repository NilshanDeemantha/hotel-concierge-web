import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { Icon } from "@/components/ui/Icon";
import { CLEANING_CHECKLIST } from "@/constants/domain";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import { useAuth } from "@/providers/AuthProvider";
import { submitCleaning } from "@/services/admin.service";
import { uploadCleaningVideo } from "@/services/storage.service";
import { getErrorMessage } from "@/utils/errors";
import { CleaningVideoSection } from "./CleaningVideoSection";
import type { CleaningRoom } from "./roomCleaning.utils";
import {
  AdminNoteBox,
  AdminNoteLabel,
  BackButton,
  ChecklistItems,
  FormColumn,
  FormSection,
  FormTitle,
  HintText,
  SectionBody,
  SectionHead,
  SectionHeading,
  SectionProgress,
} from "./RoomCleaningTab.styles";
import type { CleaningUpload } from "./RoomCleaningTab.types";
import { useVideoRecorder, type RecordedVideo } from "./useVideoRecorder";

const UPLOAD_STALL_MS = 30_000;

/** Cleans one room: tick every item, film and upload the video, then send both to the admin. */
export function CleaningForm({ room, onClose }: { room: CleaningRoom; onClose: () => void }) {
  const { user } = useAuth();
  const recorder = useVideoRecorder();
  const [ticked, setTicked] = useState<string[]>([]);
  const [upload, setUpload] = useState<CleaningUpload | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const cancelUploadRef = useRef<() => void>(undefined);

  const { video } = recorder;
  const unsent = Boolean(recorder.stream || video);
  const allTicked = ticked.length === CLEANING_CHECKLIST.length;
  const uploaded = upload?.state === "done";

  useEffect(() => () => cancelUploadRef.current?.(), []);

  // The video lives only in this page until it is sent.
  useEffect(() => {
    if (!unsent) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsent]);

  function handleBack() {
    if (!unsent || window.confirm(CLEANING_TEXT.leaveWarning)) onClose();
  }

  function handleRecord() {
    setUpload(null);
    void recorder.start();
  }

  function handleUpload({ blob }: RecordedVideo) {
    if (!user) return;
    const videoId = crypto.randomUUID();
    const task = uploadCleaningVideo(user.uid, videoId, blob);
    cancelUploadRef.current = () => task.cancel();
    setUpload({ videoId, state: "uploading", percent: 0 });

    // Firebase retries a dead connection silently for 10 minutes. Without progress, stop and offer a retry sooner.
    let stallTimer = 0;
    const watchForStall = () => {
      window.clearTimeout(stallTimer);
      stallTimer = window.setTimeout(() => task.cancel(), UPLOAD_STALL_MS);
    };
    const finish = (state: "failed" | "done") => {
      window.clearTimeout(stallTimer);
      setUpload({ videoId, state, percent: state === "done" ? 100 : 0 });
    };
    watchForStall();
    task.on(
      "state_changed",
      ({ bytesTransferred, totalBytes }) => {
        watchForStall();
        setUpload({ videoId, state: "uploading", percent: Math.floor((bytesTransferred / totalBytes) * 100) });
      },
      () => finish("failed"),
      () => finish("done"),
    );
  }

  async function handleSubmit() {
    if (!allTicked || !uploaded || !video || submitting) return;
    setSubmitting(true);
    try {
      await submitCleaning({
        roomId: room.id,
        videoId: upload.videoId,
        checklist: ticked,
        durationSeconds: video.seconds,
      });
      toast.success(CLEANING_TEXT.submitted(room.number));
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, CLEANING_TEXT.submitFailed));
      setSubmitting(false);
    }
  }

  return (
    <FormColumn>
      <BackButton type="button" disabled={submitting} onClick={handleBack}>
        <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
        {CLEANING_TEXT.back}
      </BackButton>
      <FormTitle>
        {CLEANING_TEXT.room(room.number)}
        {room.name ? ` · ${room.name}` : null}
      </FormTitle>
      {room.state === "redo" && room.last ? (
        <AdminNoteBox>
          <AdminNoteLabel>{CLEANING_TEXT.adminNote}: </AdminNoteLabel>
          {room.last.reviewNote}
        </AdminNoteBox>
      ) : null}

      <FormSection>
        <SectionHead>
          <SectionHeading>{CLEANING_TEXT.checklistTitle}</SectionHeading>
          <SectionProgress>{CLEANING_TEXT.checklistProgress(ticked.length, CLEANING_CHECKLIST.length)}</SectionProgress>
        </SectionHead>
        <ChecklistItems>
          {CLEANING_CHECKLIST.map(({ id, label }) => (
            <li key={id}>
              <CheckboxField
                label={label}
                checked={ticked.includes(id)}
                disabled={submitting}
                onChange={(checked) =>
                  setTicked((current) => (checked ? [...current, id] : current.filter((item) => item !== id)))
                }
              />
            </li>
          ))}
        </ChecklistItems>
      </FormSection>

      <FormSection>
        <SectionHead>
          <SectionHeading>{CLEANING_TEXT.videoTitle}</SectionHeading>
        </SectionHead>
        <SectionBody>
          <CleaningVideoSection
            recorder={recorder}
            upload={upload}
            disabled={submitting || upload?.state === "uploading"}
            onUpload={handleUpload}
            onRecord={handleRecord}
          />
        </SectionBody>
      </FormSection>

      <Button fullWidth disabled={!allTicked || !uploaded || submitting} onClick={() => void handleSubmit()}>
        {submitting ? CLEANING_TEXT.submitting : CLEANING_TEXT.submitAction}
      </Button>
      {allTicked && uploaded ? null : (
        <HintText>{CLEANING_TEXT.submitNeeds[allTicked ? "video" : uploaded ? "checklist" : "both"]}</HintText>
      )}
    </FormColumn>
  );
}
