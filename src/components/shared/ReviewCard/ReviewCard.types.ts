import type { ChatReview } from "@/types/chat";

export type ReviewCardProps = {
  review: ChatReview;
  readOnly?: boolean;
};

export type ReviewModalProps = {
  review: ChatReview;
  onClose: () => void;
};
