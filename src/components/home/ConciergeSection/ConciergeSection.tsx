import { SECTION_IDS } from "@/constants/routes";
import { CONCIERGE, CONCIERGE_SECTION } from "@/content/home";
import { ConciergeCard } from "./ConciergeCard";
import {
  ConciergeBanner,
  ConciergeChatButton,
  ConciergeEyebrow,
  ConciergeGrid,
  ConciergeTitle,
} from "./ConciergeSection.styles";

export function ConciergeSection() {
  return (
    <ConciergeBanner id={SECTION_IDS.concierge}>
      <ConciergeEyebrow>{CONCIERGE_SECTION.eyebrow}</ConciergeEyebrow>
      <ConciergeTitle>{CONCIERGE_SECTION.title}</ConciergeTitle>
      <ConciergeGrid>
        {CONCIERGE.map((item) => (
          <ConciergeCard key={item.title} item={item} />
        ))}
      </ConciergeGrid>
      <ConciergeChatButton>{CONCIERGE_SECTION.chatCta}</ConciergeChatButton>
    </ConciergeBanner>
  );
}
