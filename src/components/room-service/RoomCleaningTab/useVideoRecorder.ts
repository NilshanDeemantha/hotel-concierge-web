import { useCallback, useEffect, useRef, useState } from "react";
import { CLEANING_LIMITS } from "@/constants/domain";
import { CLEANING_TEXT } from "@/content/admin/cleaning";

export type RecordedVideo = { blob: Blob; seconds: number };

// First one the browser can record. WebM VP8 is first because Chrome's MP4 cannot be played back if the phone is turned
// while recording. Older iPhones only record MP4, where turning is fine.
const VIDEO_TYPES = ["video/webm;codecs=vp8", "video/webm", "video/mp4"];

// The first picture arrives a moment after recording starts. Counting later keeps a "0:30" video at 30 real seconds.
const CAMERA_LAG_MS = 500;

const CAMERA_ERRORS: Record<string, string> = {
  NotAllowedError: CLEANING_TEXT.cameraDenied,
  NotFoundError: CLEANING_TEXT.cameraMissing,
  NotReadableError: CLEANING_TEXT.cameraBusy,
};

const turnOff = (camera: MediaStream | undefined) => camera?.getTracks().forEach((track) => track.stop());

/**
 * Records one silent video from the device camera. Recording stops by itself at the maximum length; `stop` keeps the
 * video and is ignored before the minimum length. Anything else that ends it (a call, switching app, the camera going
 * away) counts as interrupted and the video is thrown away.
 */
export function useVideoRecorder() {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const startingRef = useRef(false); // true while the browser asks for the camera
  const closedRef = useRef(false);
  const endingRef = useRef<"interrupted" | "keep" | "discard">("interrupted");
  const [starting, setStarting] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null); // set while recording
  const [seconds, setSeconds] = useState(0);
  const [video, setVideo] = useState<RecordedVideo | null>(null);
  const [error, setError] = useState("");

  const end = useCallback((ending: "interrupted" | "keep" | "discard") => {
    if (recorderRef.current?.state !== "recording") return;
    endingRef.current = ending;
    recorderRef.current.stop();
  }, []);

  const start = useCallback(async () => {
    if (recorderRef.current || startingRef.current) return; // A second tap must not start a second recorder.
    startingRef.current = true;
    setStarting(true);
    setError("");
    setVideo(null);

    let camera: MediaStream | undefined;
    let recorder: MediaRecorder;
    try {
      const mimeType =
        typeof MediaRecorder === "undefined"
          ? undefined
          : VIDEO_TYPES.find((type) => MediaRecorder.isTypeSupported(type));
      if (!mimeType) throw new Error("Video recording unsupported");
      camera = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: CLEANING_LIMITS.videoWidth },
          height: { ideal: CLEANING_LIMITS.videoHeight },
          frameRate: { ideal: CLEANING_LIMITS.videoFrameRate },
        },
      });
      recorder = new MediaRecorder(camera, { mimeType, videoBitsPerSecond: CLEANING_LIMITS.videoBitsPerSecond });
    } catch (problem) {
      turnOff(camera);
      const name = problem instanceof DOMException ? problem.name : "";
      setError(CAMERA_ERRORS[name] ?? CLEANING_TEXT.cameraUnsupported);
      return;
    } finally {
      startingRef.current = false;
      setStarting(false);
    }
    if (closedRef.current) return turnOff(camera); // The page was left while the browser was asking.

    const chunks: Blob[] = [];
    const startedAt = Date.now() + CAMERA_LAG_MS;
    const elapsed = () =>
      Math.min(Math.max(Math.floor((Date.now() - startedAt) / 1000), 0), CLEANING_LIMITS.maxVideoSeconds);
    const timer = window.setInterval(() => {
      setSeconds(elapsed());
      if (elapsed() >= CLEANING_LIMITS.maxVideoSeconds) end("keep");
    }, 250);
    // Phones freeze the camera when the page is hidden, so the video would have a gap.
    const onHidden = () => document.hidden && end("interrupted");
    document.addEventListener("visibilitychange", onHidden);
    camera.getVideoTracks()[0].addEventListener("mute", () => end("interrupted"));
    // Keeps the screen on while filming, where the browser can.
    const screenLock = navigator.wakeLock?.request("screen").catch(() => null);

    recorder.ondataavailable = (event) => chunks.push(event.data);
    recorder.onstop = () => {
      const length = elapsed();
      const blob = new Blob(chunks, { type: recorder.mimeType.split(";")[0] });
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onHidden);
      void screenLock?.then((lock) => lock?.release());
      turnOff(camera);
      recorderRef.current = null;
      setStream(null);
      if (endingRef.current === "interrupted" || (endingRef.current === "keep" && blob.size === 0)) {
        setError(CLEANING_TEXT.interrupted);
      } else if (endingRef.current === "keep") {
        if (blob.size > CLEANING_LIMITS.maxVideoBytes) setError(CLEANING_TEXT.tooLarge);
        else setVideo({ blob, seconds: length });
      }
    };
    recorderRef.current = recorder;
    endingRef.current = "interrupted";
    recorder.start();
    setSeconds(0);
    setStream(camera);
  }, [end]);

  const stop = useCallback(() => {
    if (seconds >= CLEANING_LIMITS.minVideoSeconds) end("keep");
  }, [seconds, end]);
  const cancel = useCallback(() => end("discard"), [end]);

  useEffect(() => {
    closedRef.current = false;
    return () => {
      closedRef.current = true;
      end("discard"); // Leaving the page mid-recording turns the camera off.
    };
  }, [end]);

  return { starting, stream, seconds, video, error, start, stop, cancel };
}
