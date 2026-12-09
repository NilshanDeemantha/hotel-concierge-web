"use client";

import { EXPERIENCES_SECTION } from "@/content/home";
import type { ExperienceCardProps } from "./ExperienceCard.types";
import {
  ExperienceAskLink,
  ExperienceBody,
  ExperienceCardItem,
  ExperienceCategoryPill,
  ExperienceHeadingRow,
  ExperienceIcon,
  ExperienceIconBadge,
  ExperiencePhoto,
  ExperiencePhotoScrim,
  ExperienceText,
  ExperienceTimingPill,
  ExperienceTitle,
} from "./ExperiencesSection.styles";

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <ExperienceCardItem id={item.id}>
      <ExperiencePhoto
        src={item.image}
        alt={item.alt}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
      >
        <ExperiencePhotoScrim aria-hidden="true" />
        <ExperienceCategoryPill>{item.categoryLabel}</ExperienceCategoryPill>
        <ExperienceTimingPill>{item.timing}</ExperienceTimingPill>
      </ExperiencePhoto>

      <ExperienceBody>
        <ExperienceHeadingRow>
          <ExperienceIconBadge aria-hidden="true">
            <ExperienceIcon name={item.icon} size={18} strokeWidth={1.9} />
          </ExperienceIconBadge>
          <ExperienceTitle>{item.title}</ExperienceTitle>
        </ExperienceHeadingRow>
        <ExperienceText>{item.text}</ExperienceText>
        <ExperienceAskLink prompt={item.prompt}>{EXPERIENCES_SECTION.askCta}</ExperienceAskLink>
      </ExperienceBody>
    </ExperienceCardItem>
  );
}
