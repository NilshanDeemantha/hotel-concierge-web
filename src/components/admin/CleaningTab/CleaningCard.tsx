import { FirebaseError } from "firebase/app";
import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TextareaField } from "@/components/ui/TextareaField";
import { CLEANING_LIMITS } from "@/constants/domain";
import { CLEANING_TEXT, formatVideoClock } from "@/content/admin/cleaning";
import { reviewCleaning } from "@/services/admin.service";
import { getCleaningVideoUrl } from "@/services/storage.service";
import type { BadgeVariant } from "@/styles/primitives";
import type { CleaningStatus, RoomCleaningData } from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import { formatShortDateTime } from "@/utils/format";
import {
  CleaningActions,
  CleaningBody,
  CleaningCardFrame,
  CleaningFacts,
  CleaningHeaderRow,
  CleaningNote,
  CleaningProblem,
  CleaningStatusBadge,
  CleaningSubline,
  CleaningTitle,
  CleaningTitleBox,
  CleaningVideoFrame,
  CleaningVideoPlayer,
  SendBackForm,
} from "./CleaningTab.styles";

const STATUS_BADGE: Record<CleaningStatus, BadgeVariant> = { submitted: "accent", approved: "ok", sent_back: "danger" };

function CleaningVideo({ path, roomLabel }: { path: string; roomLabel: string }) {
  const [url, setUrl] = useState("");
  const [opening, setOpening] = useState(false);
  const [problem, setProblem] = useState("");

  async function handleWatch() {
    setOpening(true);
    setProblem("");
    try {
      setUrl(await getCleaningVideoUrl(path));
    } catch (error) {
      const gone = error instanceof FirebaseError && error.code === "storage/object-not-found";
      setProblem(gone ? CLEANING_TEXT.videoGone : CLEANING_TEXT.videoFailed);
    } finally {
      setOpening(false);
    }
  }

  if (url) {
    return (
      <CleaningVideoFrame>
        <CleaningVideoPlayer
          src={url}
          aria-label={roomLabel}
          controls
          autoPlay
          muted
          playsInline
          onError={() => {
            setUrl("");
            setProblem(CLEANING_TEXT.videoFailed);
          }}
        />
      </CleaningVideoFrame>
    );
  }
  return (
    <>
      <Button variant="outline" size="sm" fullWidth disabled={opening} onClick={() => void handleWatch()}>
        <Icon name="video" size={16} strokeWidth={2.1} />
        {opening ? CLEANING_TEXT.openingVideo : CLEANING_TEXT.watchAction}
      </Button>
      {problem ? <CleaningProblem role="alert">{problem}</CleaningProblem> : null}
    </>
  );
}

/** One cleaned room: who sent it, its video, and the admin's decision. */
export function CleaningCard({ cleaning }: { cleaning: RoomCleaningData }) {
  const [busy, setBusy] = useState(false);
  const [sendingBack, setSendingBack] = useState(false);
  const [note, setNote] = useState("");
  const { roomNumber, status } = cleaning;
  const roomLabel = CLEANING_TEXT.room(roomNumber);

  async function review(approved: boolean) {
    setBusy(true);
    try {
      await reviewCleaning(cleaning.id, approved, note);
      toast.success(approved ? CLEANING_TEXT.approvedToast(roomNumber) : CLEANING_TEXT.sentBackToast(roomNumber));
    } catch (error) {
      toast.error(getErrorMessage(error, CLEANING_TEXT.reviewFailed));
    } finally {
      setBusy(false);
    }
  }

  function handleSendBack(event: FormEvent) {
    event.preventDefault();
    void review(false);
  }

  return (
    <CleaningCardFrame>
      <CleaningHeaderRow>
        <CleaningTitleBox>
          <CleaningTitle>
            {roomLabel}
            {cleaning.roomName ? ` · ${cleaning.roomName}` : null}
          </CleaningTitle>
          <CleaningSubline>
            {CLEANING_TEXT.sentBy(cleaning.submittedByName, formatShortDateTime(cleaning.submittedAt))}
          </CleaningSubline>
        </CleaningTitleBox>
        <CleaningStatusBadge variant={STATUS_BADGE[status]} size="xs">
          {CLEANING_TEXT.statuses[status]}
        </CleaningStatusBadge>
      </CleaningHeaderRow>

      <CleaningFacts>
        <span>{CLEANING_TEXT.checklistDone(cleaning.checklist.length)}</span>
        <span>{CLEANING_TEXT.reportedLength(formatVideoClock(cleaning.durationSeconds))}</span>
        {status === "submitted" ? null : (
          <span>
            {CLEANING_TEXT.reviewedBy(
              CLEANING_TEXT.statuses[status],
              cleaning.reviewedByName,
              formatShortDateTime(cleaning.reviewedAt),
            )}
          </span>
        )}
      </CleaningFacts>

      <CleaningBody>
        {status === "sent_back" ? <CleaningNote>{cleaning.reviewNote}</CleaningNote> : null}
        <CleaningVideo path={cleaning.videoPath} roomLabel={roomLabel} />

        {status !== "submitted" ? null : sendingBack ? (
          <SendBackForm onSubmit={handleSendBack}>
            <TextareaField
              label={CLEANING_TEXT.noteLabel}
              value={note}
              maxLength={CLEANING_LIMITS.maxNoteChars}
              required
              autoFocus
              onChange={(event) => setNote(event.target.value)}
            />
            <CleaningActions>
              <Button variant="outline" size="sm" disabled={busy} onClick={() => setSendingBack(false)}>
                {CLEANING_TEXT.cancel}
              </Button>
              <Button type="submit" size="sm" disabled={busy || !note.trim()}>
                {CLEANING_TEXT.confirmSendBack}
              </Button>
            </CleaningActions>
          </SendBackForm>
        ) : (
          <CleaningActions>
            <Button variant="dangerOutline" size="sm" disabled={busy} onClick={() => setSendingBack(true)}>
              {CLEANING_TEXT.sendBackAction}
            </Button>
            <Button size="sm" disabled={busy} onClick={() => void review(true)}>
              <Icon name="check" size={16} strokeWidth={2.4} />
              {CLEANING_TEXT.approveAction}
            </Button>
          </CleaningActions>
        )}
      </CleaningBody>
    </CleaningCardFrame>
  );
}
