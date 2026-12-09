import type { ConciergeCardProps } from "./ConciergeCard.types";
import { ConciergeCardFrame, ConciergeCardText, ConciergeCardTitle, ConciergeIcon } from "./ConciergeSection.styles";

export function ConciergeCard({ item }: ConciergeCardProps) {
  return (
    <ConciergeCardFrame as="li" variant="darkGlass">
      <ConciergeIcon name={item.icon} size={28} strokeWidth={1.8} />
      <ConciergeCardTitle>{item.title}</ConciergeCardTitle>
      <ConciergeCardText>{item.text}</ConciergeCardText>
    </ConciergeCardFrame>
  );
}
