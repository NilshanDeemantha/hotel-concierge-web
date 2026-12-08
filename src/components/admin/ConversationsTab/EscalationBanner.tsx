import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import {
  EscalationBannerRoot,
  EscalationHint,
  EscalationReason,
  EscalationText,
  HandBackButton,
} from "./ConversationsTab.styles";
import type { EscalationBannerProps } from "./ConversationsTab.types";

export function EscalationBanner({ reason, handingBack, onHandBack }: EscalationBannerProps) {
  return (
    <EscalationBannerRoot role="status">
      <EscalationText>
        <EscalationReason>{reason}</EscalationReason>
        <EscalationHint>{CONVERSATIONS_TEXT.waitingBanner}</EscalationHint>
      </EscalationText>
      <HandBackButton variant="dangerOutline" size="sm" disabled={handingBack} onClick={onHandBack}>
        {CONVERSATIONS_TEXT.handBack}
      </HandBackButton>
    </EscalationBannerRoot>
  );
}
