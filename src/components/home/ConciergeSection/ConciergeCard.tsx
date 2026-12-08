import { Card } from "@/components/ui/Card";
import type { ConciergeCardProps } from "./ConciergeCard.types";
import { ConciergeCardText, ConciergeCardTitle, ConciergeIcon } from "./ConciergeSection.styles";

export function ConciergeCard({ item }: ConciergeCardProps) {
  return (
    <Card as="li" variant="darkCard">
      <ConciergeIcon name={item.icon} size={28} strokeWidth={1.8} />
      <ConciergeCardTitle>{item.title}</ConciergeCardTitle>
      <ConciergeCardText>{item.text}</ConciergeCardText>
    </Card>
  );
}
