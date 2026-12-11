import type { ChatVoice } from "@/types/chat";

export type VoiceNoteProps = {
  voice: ChatVoice;
  /** Staff only: adds a button that reveals what Xenia heard. */
  showTranscript?: boolean;
};
