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
import { NextGuest } from "./NextGuest";
import { cleanedFor, type StaffRoom } from "./rooms.utils";
import {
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
} from "./RoomsTab.styles";
import type { CleaningUpload } from "./RoomsTab.types";
import { useVideoRecorder, type RecordedVideo } from "./useVideoRecorder";

const UPLOAD_STALL_MS = 30_000;

/** Cleans one room: tick every item and guest request, film and upload the video, then save both. `room` is live. */
export function CleaningForm({
  room,
  todayIso,
  onClose,
}: {
  room: StaffRoom;
  todayIso: string;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const recorder = useVideoRecorder();
  const [ticked, setTicked] = useState<string[]>([]);
  const [upload, setUpload] = useState<CleaningUpload | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const cancelUploadRef = useRef<() => void>(undefined);

  const { video } = recorder;
  const unsent = Boolean(recorder.stream || video);
  const booking = cleanedFor(room);
  const items = [
    ...(booking?.roomRequests ?? []).map((request) => ({ id: `request:${request}`, label: request, request })),
    ...CLEANING_CHECKLIST.map((item) => ({ ...item, request: undefined })),
  ];
  const done = items.filter(({ id }) => ticked.includes(id));
  const allTicked = done.length === items.length;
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
        checklist: CLEANING_CHECKLIST.map(({ id }) => id),
        durationSeconds: video.seconds,
        bookingId: booking?.id,
        requests: booking?.roomRequests ?? [],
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
      {room.next && booking === room.next ? <NextGuest booking={room.next} last={room.last} todayIso={todayIso} /> : null}

      <FormSection>
        <SectionHead>
          <SectionHeading>{CLEANING_TEXT.checklistTitle}</SectionHeading>
          <SectionProgress>{CLEANING_TEXT.checklistProgress(done.length, items.length)}</SectionProgress>
        </SectionHead>
        <ChecklistItems>
          {items.map(({ id, label, request }) => (
            <li key={id}>
              <CheckboxField
                label={request ? CLEANING_TEXT.requestItem(label) : label}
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
