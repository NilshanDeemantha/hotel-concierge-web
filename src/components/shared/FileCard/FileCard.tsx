import { Icon } from "@/components/ui/Icon";
import { CHAT_TEXT } from "@/content/chat";
import {
  FileCardIconBox,
  FileCardKind,
  FileCardLink,
  FileCardMeta,
  FileCardName,
  FileCardOpenPill,
} from "./FileCard.styles";
import type { FileCardProps } from "./FileCard.types";

/** Renders a downloadable PDF/document attachment sent by Xenia (opens in a new tab). */
export function FileCard({ document }: FileCardProps) {
  return (
    <FileCardLink
      href={document.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={CHAT_TEXT.openFile(document.name)}
    >
      <FileCardIconBox aria-hidden="true">
        <Icon name="document" size={22} />
      </FileCardIconBox>
      <FileCardMeta>
        <FileCardName>{document.name}</FileCardName>
        <FileCardKind>{CHAT_TEXT.fileKind}</FileCardKind>
      </FileCardMeta>
      <FileCardOpenPill>{CHAT_TEXT.fileOpen}</FileCardOpenPill>
    </FileCardLink>
  );
}
