import type { ChatDocument, ChatPayment, ChatReview } from "@/types/chat";

export type MessageAttachmentsProps = {
  payment?: ChatPayment;
  document?: ChatDocument;
  review?: ChatReview;
  images: string[];
  readOnlyPayment?: boolean;
  readOnlyReview?: boolean;
};
