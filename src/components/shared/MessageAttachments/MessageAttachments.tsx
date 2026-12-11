import { FileCard } from "@/components/shared/FileCard";
import { MessagePhotoGrid } from "@/components/shared/MessagePhotoGrid";
import { PayButton } from "@/components/shared/PayButton";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { VoiceNote } from "@/components/shared/VoiceNote";
import type { MessageAttachmentsProps } from "./MessageAttachments.types";

/** Unified attachment renderer (voice notes, payment links, documents, review cards, photos) shared by guest and admin chat views. */
export function MessageAttachments({
  payment,
  document,
  review,
  images,
  voice,
  readOnlyPayment = false,
  readOnlyReview = false,
  showVoiceTranscript = false,
}: MessageAttachmentsProps) {
  return (
    <>
      {voice ? <VoiceNote voice={voice} showTranscript={showVoiceTranscript} /> : null}
      {payment ? <PayButton payment={payment} readOnly={readOnlyPayment} /> : null}
      {document ? <FileCard document={document} /> : null}
      {review ? <ReviewCard review={review} readOnly={readOnlyReview} /> : null}
      <MessagePhotoGrid images={images} />
    </>
  );
}
