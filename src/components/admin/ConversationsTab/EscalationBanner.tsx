import { Icon } from "@/components/ui/Icon";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import {
  EscalationBannerRoot,
  EscalationHint,
  EscalationIconBox,
  EscalationReason,
  EscalationText,
  HandBackButton,
} from "./ConversationsTab.styles";
import type { EscalationBannerProps } from "./ConversationsTab.types";

export function EscalationBanner({ reason, handingBack, onHandBack }: EscalationBannerProps) {
  return (
    <EscalationBannerRoot role="status">
      <EscalationIconBox aria-hidden="true">
        <Icon name="bell" size={18} strokeWidth={2} />
      </EscalationIconBox>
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
