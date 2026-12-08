import type { ChatDocument, ChatPayment } from "@/types/chat";

export type MessageAttachmentsProps = {
  payment?: ChatPayment;
  document?: ChatDocument;
  images: string[];
  readOnlyPayment?: boolean;
};
