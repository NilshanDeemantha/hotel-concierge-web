import { FileCard } from "@/components/shared/FileCard";
import { MessagePhotoGrid } from "@/components/shared/MessagePhotoGrid";
import { PayButton } from "@/components/shared/PayButton";
import { ReviewCard } from "@/components/shared/ReviewCard";
import type { MessageAttachmentsProps } from "./MessageAttachments.types";

/** Unified attachment renderer (payment links, documents, review cards, photos) shared by guest and admin chat views. */
export function MessageAttachments({
  payment,
  document,
  review,
  images,
  readOnlyPayment = false,
  readOnlyReview = false,
}: MessageAttachmentsProps) {
  return (
    <>
      {payment ? <PayButton payment={payment} readOnly={readOnlyPayment} /> : null}
      {document ? <FileCard document={document} /> : null}
      {review ? <ReviewCard review={review} readOnly={readOnlyReview} /> : null}
      <MessagePhotoGrid images={images} />
    </>
  );
}
