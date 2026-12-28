import { FirebaseError } from "firebase/app";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CLEANING_CHECKLIST } from "@/constants/domain";
import { CLEANING_TEXT, formatVideoClock } from "@/content/admin/cleaning";
import { getCleaningVideoUrl } from "@/services/storage.service";
import type { RoomCleaningData } from "@/types/admin";
import { formatShortDateTime } from "@/utils/format";
import {
  ChecklistNames,
  ChecklistSummary,
  CleaningBody,
  CleaningCardFrame,
  CleaningFacts,
  CleaningProblem,
  CleaningSubline,
  CleaningTitle,
  CleaningTitleBox,
  CleaningVideoFrame,
  CleaningVideoPlayer,
} from "./CleaningTab.styles";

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

/** One cleaned room, kept as proof: who cleaned it and when, for which guest, what was ticked, and the video. */
export function CleaningCard({ cleaning }: { cleaning: RoomCleaningData }) {
  const { roomNumber, roomName, checklist, requests } = cleaning;
  const roomLabel = CLEANING_TEXT.room(roomNumber);
  return (
    <CleaningCardFrame>
      <CleaningTitleBox>
        <CleaningTitle>{[roomLabel, roomName].filter(Boolean).join(" · ")}</CleaningTitle>
        <CleaningSubline>
          {CLEANING_TEXT.cleanedBy(cleaning.submittedByName, formatShortDateTime(cleaning.submittedAt))}
        </CleaningSubline>
      </CleaningTitleBox>

      <CleaningFacts>
        {cleaning.bookingReference ? (
          <span>{CLEANING_TEXT.readyFor(cleaning.guestName, cleaning.bookingReference)}</span>
        ) : null}
        {requests.length > 0 ? <span>{CLEANING_TEXT.requestsDone(requests)}</span> : null}
        <span>{CLEANING_TEXT.reportedLength(formatVideoClock(cleaning.durationSeconds))}</span>
        <details>
          <ChecklistSummary>{CLEANING_TEXT.checklistDone(checklist.length)}</ChecklistSummary>
          <ChecklistNames>
            {CLEANING_CHECKLIST.filter(({ id }) => checklist.includes(id)).map(({ id, label }) => (
              <li key={id}>{label}</li>
            ))}
          </ChecklistNames>
        </details>
      </CleaningFacts>

      <CleaningBody>
        <CleaningVideo path={cleaning.videoPath} roomLabel={roomLabel} />
      </CleaningBody>
    </CleaningCardFrame>
  );
}
