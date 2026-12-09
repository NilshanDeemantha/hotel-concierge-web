"use client";

import { ROOMS_SECTION } from "@/content/home";
import type { RoomCardProps } from "./RoomCard.types";
import {
  RoomActionsRow,
  RoomAskButton,
  RoomBadgePill,
  RoomCardBody,
  RoomCardDetail,
  RoomCardItem,
  RoomCardPhoto,
  RoomCardTitle,
  RoomCardTopMeta,
  RoomCategoryTag,
  RoomDetailsButton,
  RoomPhotoScrim,
  RoomPhotoTrigger,
  RoomSpecIcon,
  RoomSpecItem,
  RoomSpecsRow,
  RoomTagBadge,
  RoomTagline,
  RoomTagList,
  RoomViewPill,
} from "./RoomsSection.styles";

export function RoomCard({ room, onOpenDetails }: RoomCardProps) {
  const isFeatured = Boolean(room.featured);
  const visibleTags = room.tags.slice(0, 3);
  const extraCount = Math.max(0, room.amenities.length - visibleTags.length);

  return (
    <RoomCardItem>
      <RoomPhotoTrigger
        type="button"
        aria-label={`${ROOMS_SECTION.detailsCta}: ${room.name}`}
        onClick={() => onOpenDetails(room)}
      >
        <RoomCardPhoto
          src={room.image}
          alt={room.alt}
          sizes="(min-width: 768px) 33vw, 100vw"
          imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
        >
          <RoomPhotoScrim aria-hidden="true" />
          <RoomBadgePill $featured={isFeatured}>{room.badge}</RoomBadgePill>
          <RoomViewPill>{room.view === "sea" ? "Sea view" : "Garden view"}</RoomViewPill>
        </RoomCardPhoto>
      </RoomPhotoTrigger>

      <RoomCardBody>
        <RoomCardTopMeta>
          <RoomTagline>{room.tagline}</RoomTagline>
          <RoomCategoryTag>{room.category}</RoomCategoryTag>
        </RoomCardTopMeta>
        <RoomCardTitle>{room.name}</RoomCardTitle>

        <RoomSpecsRow>
          <RoomSpecItem>
            <RoomSpecIcon name="bed" size={15} strokeWidth={2} />
            <span>{room.bed}</span>
          </RoomSpecItem>
          <RoomSpecItem>
            <RoomSpecIcon name="users" size={15} strokeWidth={2} />
            <span>{room.occupancy}</span>
          </RoomSpecItem>
        </RoomSpecsRow>

        <RoomCardDetail>{room.detail}</RoomCardDetail>

        <RoomTagList>
          {visibleTags.map((tag) => (
            <li key={tag}>
              <RoomTagBadge variant="outline" size="sm">
                {tag}
              </RoomTagBadge>
            </li>
          ))}
          {extraCount > 0 ? (
            <li>
              <RoomTagBadge variant="brand" size="sm">
                +{extraCount} amenities
              </RoomTagBadge>
            </li>
          ) : null}
        </RoomTagList>

        <RoomActionsRow>
          <RoomDetailsButton type="button" onClick={() => onOpenDetails(room)}>
            {ROOMS_SECTION.detailsCta}
          </RoomDetailsButton>
          <RoomAskButton prompt={room.prompt}>{ROOMS_SECTION.askXeniaCta}</RoomAskButton>
        </RoomActionsRow>
      </RoomCardBody>
    </RoomCardItem>
  );
}
