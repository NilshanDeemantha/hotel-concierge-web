import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CLEANING_LIMITS } from "@/constants/domain";
import { CLEANING_TEXT } from "@/content/admin/cleaning";
import type { CleaningUpload } from "./RoomCleaningTab.types";
import {
  ButtonRow,
  DoneText,
  HintText,
  ProblemText,
  RecordingClock,
  RecordingDot,
  UploadBar,
  VideoFrame,
  VideoPicture,
} from "./RoomCleaningTab.styles";
import type { RecordedVideo, useVideoRecorder } from "./useVideoRecorder";

function LiveCamera({ stream, seconds }: { stream: MediaStream; seconds: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = stream;
  }, [stream]);

  return (
    <VideoFrame>
      <VideoPicture ref={videoRef} aria-label={CLEANING_TEXT.livePreview} autoPlay muted playsInline />
      <RecordingClock role="timer" $ready={seconds >= CLEANING_LIMITS.minVideoSeconds}>
        <RecordingDot aria-hidden="true" />
        {CLEANING_TEXT.clock(seconds, CLEANING_LIMITS.maxVideoSeconds)}
      </RecordingClock>
    </VideoFrame>
  );
}

function VideoPreview({ video }: { video: RecordedVideo }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const next = URL.createObjectURL(video.blob);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the link must be made and released together
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [video]);

  return (
    <VideoFrame>
      <VideoPicture src={url} aria-label={CLEANING_TEXT.recorded(video.seconds)} controls muted playsInline />
    </VideoFrame>
  );
}

/** Step 2 of a cleaning: film the room, look at the video, then upload it or record again. */
export function CleaningVideoSection({
  recorder,
  upload,
  disabled,
  onUpload,
  onRecord,
}: {
  recorder: ReturnType<typeof useVideoRecorder>;
  upload: CleaningUpload | null;
  disabled: boolean;
  onUpload: (video: RecordedVideo) => void;
  onRecord: () => void;
}) {
  const { starting, stream, seconds, video, error } = recorder;

  if (stream) {
    const secondsLeft = CLEANING_LIMITS.minVideoSeconds - seconds;
    return (
      <>
        <LiveCamera stream={stream} seconds={seconds} />
        <ButtonRow>
          <Button variant="outline" onClick={recorder.cancel}>
            {CLEANING_TEXT.cancelRecording}
          </Button>
          <Button disabled={secondsLeft > 0} onClick={recorder.stop}>
            {secondsLeft > 0 ? CLEANING_TEXT.stopIn(secondsLeft) : CLEANING_TEXT.stopAction}
          </Button>
        </ButtonRow>
      </>
    );
  }

  if (!video) {
    return (
      <>
        <HintText>{CLEANING_TEXT.videoHint}</HintText>
        {error ? <ProblemText role="alert">{error}</ProblemText> : null}
        <Button fullWidth disabled={starting} onClick={onRecord}>
          <Icon name="video" size={18} strokeWidth={2.1} />
          {starting ? CLEANING_TEXT.openingCamera : CLEANING_TEXT.recordAction}
        </Button>
      </>
    );
  }

  return (
    <>
      <VideoPreview video={video} />
      <HintText>{CLEANING_TEXT.recorded(video.seconds)}</HintText>
      {upload?.state === "uploading" ? (
        <>
          <UploadBar value={upload.percent} max={100} aria-label={CLEANING_TEXT.uploadProgress} />
          <HintText>{CLEANING_TEXT.uploading(upload.percent)}</HintText>
        </>
      ) : upload?.state === "done" ? (
        <DoneText role="status">
          <Icon name="check" size={16} strokeWidth={2.4} />
          {CLEANING_TEXT.uploaded}
        </DoneText>
      ) : null}
      {upload?.state === "failed" ? <ProblemText role="alert">{CLEANING_TEXT.uploadFailed}</ProblemText> : null}
      <ButtonRow>
        <Button variant="outline" disabled={disabled} onClick={onRecord}>
          {CLEANING_TEXT.recordAgain}
        </Button>
        {!upload || upload.state === "failed" ? (
          <Button onClick={() => onUpload(video)}>
            {upload ? CLEANING_TEXT.retryUpload : CLEANING_TEXT.uploadAction}
          </Button>
        ) : null}
      </ButtonRow>
    </>
  );
}
