import { tw } from "@/styles/tw";

export const VoiceNoteRoot = tw("div", "flex flex-col gap-1.5");
export const VoiceNoteAudio = tw("audio", "h-10 w-64 max-w-full");
export const TranscriptToggle = tw(
  "button",
  "self-start rounded-full border border-line bg-bg px-3 py-1 text-[13px] font-semibold text-ink",
);
export const TranscriptText = tw("p", "text-[14px] whitespace-pre-wrap");
