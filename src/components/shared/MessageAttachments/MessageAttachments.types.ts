import type { ChatDocument, ChatPayment, ChatReview, ChatVoice } from "@/types/chat";

export type MessageAttachmentsProps = {
  payment?: ChatPayment;
  document?: ChatDocument;
  review?: ChatReview;
  images: string[];
  voice?: ChatVoice;
  readOnlyPayment?: boolean;
  readOnlyReview?: boolean;
  showVoiceTranscript?: boolean;
};
