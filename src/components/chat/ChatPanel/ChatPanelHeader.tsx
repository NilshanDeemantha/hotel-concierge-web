import { Icon } from "@/components/ui/Icon";
import { CHAT_TEXT } from "@/content/chat";
import {
  PanelAgentName,
  PanelAgentSubtitle,
  PanelAvatar,
  PanelBackButton,
  PanelCloseButton,
  PanelHeaderBar,
  PanelIdentity,
} from "./ChatPanel.styles";
import type { ChatPanelHeaderProps } from "./ChatPanel.types";

export function ChatPanelHeader({ onClose }: ChatPanelHeaderProps) {
  return (
    <PanelHeaderBar>
      <PanelBackButton type="button" aria-label={CHAT_TEXT.backToSite} onClick={onClose}>
        <Icon name="arrowLeft" strokeWidth={2.2} />
      </PanelBackButton>
      <PanelAvatar aria-hidden="true">X</PanelAvatar>
      <PanelIdentity>
        <PanelAgentName>{CHAT_TEXT.agentName}</PanelAgentName>
        <PanelAgentSubtitle>{CHAT_TEXT.agentSubtitle}</PanelAgentSubtitle>
      </PanelIdentity>
      <PanelCloseButton type="button" aria-label={CHAT_TEXT.closeChat} onClick={onClose}>
        <Icon name="close" roundJoin={false} />
      </PanelCloseButton>
    </PanelHeaderBar>
  );
}
