import type { ExperienceCardProps } from "./ExperienceCard.types";
import { ExperienceCardFrame, ExperienceIcon, ExperienceText, ExperienceTitle } from "./ExperiencesSection.styles";

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <ExperienceCardFrame as="li" id={item.id} variant="featureCard">
      <ExperienceIcon name={item.icon} size={28} strokeWidth={1.8} />
      <ExperienceTitle>{item.title}</ExperienceTitle>
      <ExperienceText>{item.text}</ExperienceText>
    </ExperienceCardFrame>
  );
}
