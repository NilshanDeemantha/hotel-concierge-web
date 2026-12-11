import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { CHAT_LIMITS } from "@/constants/domain";
import { CHAT_TEXT } from "@/content/chat";

// First one the browser can record: Chrome/Firefox give WebM, Safari MP4. Gemini reads all three.
const AUDIO_TYPES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];

/**
 * Records one voice note from the microphone. `stop(true)` hands the audio to `onRecorded`, `stop(false)` discards it;
 * recording stops and sends by itself at the length limit.
 */
export function useVoiceRecorder(onRecorded: (audio: Blob) => void) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const startingRef = useRef(false); // true while the browser asks for the microphone
  const keepRef = useRef(false);
  const [seconds, setSeconds] = useState<number | null>(null); // null while not recording

  const stop = useCallback((keep: boolean) => {
    keepRef.current = keep;
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }, []);

  const start = useCallback(async () => {
    if (recorderRef.current || startingRef.current) return; // A second tap must not start a second recorder.
    startingRef.current = true;
    let stream: MediaStream;
    try {
      if (typeof MediaRecorder === "undefined") throw new Error("MediaRecorder unsupported");
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      toast.error(CHAT_TEXT.micUnavailable);
      return;
    } finally {
      startingRef.current = false;
    }

    const mimeType = AUDIO_TYPES.find((type) => MediaRecorder.isTypeSupported(type));
    const recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: CHAT_LIMITS.voiceBitsPerSecond });
    const chunks: Blob[] = [];
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setSeconds(elapsed);
      if (elapsed >= CHAT_LIMITS.maxVoiceSeconds) stop(true);
    }, 250);

    recorder.ondataavailable = (event) => chunks.push(event.data);
    recorder.onstop = () => {
      window.clearInterval(timer);
      stream.getTracks().forEach((track) => track.stop());
      recorderRef.current = null;
      setSeconds(null);
      if (keepRef.current && chunks.length) onRecorded(new Blob(chunks, { type: recorder.mimeType }));
    };
    recorderRef.current = recorder;
    keepRef.current = false;
    recorder.start();
    setSeconds(0);
  }, [onRecorded, stop]);

  useEffect(() => () => stop(false), [stop]); // Closing the chat mid-recording discards it.

  return { recording: seconds !== null, seconds: seconds ?? 0, start, stop };
}
