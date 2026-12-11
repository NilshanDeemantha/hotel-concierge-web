"use client";

import { useState } from "react";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { CHAT_TEXT } from "@/content/chat";
import { TranscriptText, TranscriptToggle, VoiceNoteAudio, VoiceNoteRoot } from "./VoiceNote.styles";
import type { VoiceNoteProps } from "./VoiceNote.types";

/** A guest's voice note player; staff can also reveal its transcript. */
export function VoiceNote({ voice, showTranscript = false }: VoiceNoteProps) {
  const [open, setOpen] = useState(false);

  return (
    <VoiceNoteRoot>
      <VoiceNoteAudio controls preload="metadata" src={voice.url} aria-label={CHAT_TEXT.voiceNote} />
      {showTranscript && voice.transcript ? (
        <>
          <TranscriptToggle type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? CONVERSATIONS_TEXT.hideTranscript : CONVERSATIONS_TEXT.showTranscript}
          </TranscriptToggle>
          {open ? <TranscriptText>{voice.transcript}</TranscriptText> : null}
        </>
      ) : null}
    </VoiceNoteRoot>
  );
}
