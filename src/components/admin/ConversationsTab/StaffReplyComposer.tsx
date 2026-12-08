import type { FormEvent } from "react";
import { CHAT_LIMITS } from "@/constants/domain";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import {
  StaffComposerForm,
  StaffComposerInput,
  StaffComposerRow,
  StaffComposerSubmit,
} from "./ConversationsTab.styles";
import type { StaffReplyComposerProps } from "./ConversationsTab.types";

export function StaffReplyComposer({ draft, sending, onDraftChange, onSubmit }: StaffReplyComposerProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <StaffComposerForm onSubmit={handleSubmit}>
      <StaffComposerRow>
        <StaffComposerInput
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          maxLength={CHAT_LIMITS.maxMessageChars}
          placeholder={CONVERSATIONS_TEXT.placeholder}
          aria-label={CONVERSATIONS_TEXT.placeholder}
        />
        <StaffComposerSubmit type="submit" disabled={sending || !draft.trim()}>
          {CONVERSATIONS_TEXT.send}
        </StaffComposerSubmit>
      </StaffComposerRow>
    </StaffComposerForm>
  );
}
