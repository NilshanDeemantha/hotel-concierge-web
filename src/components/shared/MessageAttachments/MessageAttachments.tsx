import { FileCard } from "@/components/shared/FileCard";
import { MessagePhotoGrid } from "@/components/shared/MessagePhotoGrid";
import { PayButton } from "@/components/shared/PayButton";
import type { MessageAttachmentsProps } from "./MessageAttachments.types";

/** Unified attachment renderer (payment links, documents, photos) shared by guest and admin chat views. */
export function MessageAttachments({
  payment,
  document,
  images,
  readOnlyPayment = false,
}: MessageAttachmentsProps) {
  return (
    <>
      {payment ? <PayButton payment={payment} readOnly={readOnlyPayment} /> : null}
      {document ? <FileCard document={document} /> : null}
      <MessagePhotoGrid images={images} />
    </>
  );
}
