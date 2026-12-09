import { Icon } from "@/components/ui/Icon";
import { SECTION_IDS } from "@/constants/routes";
import { CONCIERGE, CONCIERGE_SECTION } from "@/content/home";
import { ConciergeCard } from "./ConciergeCard";
import {
  ConciergeBanner,
  ConciergeChatButton,
  ConciergeEyebrow,
  ConciergeGrid,
  ConciergeHeader,
  ConciergePromptIcon,
  ConciergePromptPill,
  ConciergePromptsBox,
  ConciergePromptsLabel,
  ConciergePromptsList,
  ConciergeSubtitle,
  ConciergeTitle,
} from "./ConciergeSection.styles";

export function ConciergeSection() {
  return (
    <ConciergeBanner id={SECTION_IDS.concierge}>
      <ConciergeHeader>
        <div>
          <ConciergeEyebrow>{CONCIERGE_SECTION.eyebrow}</ConciergeEyebrow>
          <ConciergeTitle>{CONCIERGE_SECTION.title}</ConciergeTitle>
        </div>
        <ConciergeSubtitle>{CONCIERGE_SECTION.subtitle}</ConciergeSubtitle>
      </ConciergeHeader>

      <ConciergeGrid>
        {CONCIERGE.map((item) => (
          <ConciergeCard key={item.title} item={item} />
        ))}
      </ConciergeGrid>

      <ConciergePromptsBox>
        <ConciergePromptsLabel>
          <Icon name="sparkles" size={14} strokeWidth={2.1} />
          {CONCIERGE_SECTION.quickPromptsLabel}
        </ConciergePromptsLabel>
        <ConciergePromptsList>
          {CONCIERGE_SECTION.quickPrompts.map((prompt) => (
            <ConciergePromptPill key={prompt} prompt={prompt} hideIcon>
              <ConciergePromptIcon name="sparkles" size={14} strokeWidth={2} />
              <span>&ldquo;{prompt}&rdquo;</span>
            </ConciergePromptPill>
          ))}
        </ConciergePromptsList>
      </ConciergePromptsBox>

      <ConciergeChatButton>{CONCIERGE_SECTION.chatCta}</ConciergeChatButton>
    </ConciergeBanner>
  );
}
