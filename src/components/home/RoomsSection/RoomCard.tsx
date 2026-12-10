"use client";

import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { RoomTypeEnum } from "@/constants/domain";
import { ROOMS_SECTION } from "@/content/home";
import { formatCurrency } from "@/utils/format";
import {
  buildRoomInquiryPrompt,
  getRoomBedLabel,
  getRoomBlurb,
  getRoomCategory,
  getRoomHighlights,
  getRoomView,
} from "@/utils/room-display";
import type { RoomCardProps } from "./RoomCard.types";
import {
  RoomActionsRow,
  RoomAskButton,
  RoomBadgePill,
  RoomBoardItem,
  RoomBoardLabel,
  RoomBoardName,
  RoomBoardPrice,
  RoomBoardStrip,
  RoomCardBody,
  RoomCardDetail,
  RoomCardItem,
  RoomCardPhoto,
  RoomCardTitle,
  RoomCardTopMeta,
  RoomCategoryTag,
  RoomDetailsButton,
  RoomDiscountBadge,
  RoomDiscountPhotoPill,
  RoomNewPrice,
  RoomNewPriceRow,
  RoomNoticeTag,
  RoomOldPrice,
  RoomOldPriceRow,
  RoomPhotoCountPill,
  RoomPhotoFallback,
  RoomPhotoScrim,
  RoomPhotoTrigger,
  RoomPriceUnit,
  RoomPricingBlock,
  RoomSpecIcon,
  RoomSpecItem,
  RoomSpecsRow,
  RoomTagBadge,
  RoomTagline,
  RoomTagList,
  RoomTitleRow,
  RoomViewPill,
} from "./RoomsSection.styles";

export function RoomCard({ room, onOpenDetails }: RoomCardProps) {
  const category = getRoomCategory(room.type);
  const view = getRoomView(room);
  const bed = getRoomBedLabel(room);
  const highlights = getRoomHighlights(room, 3);
  const extraCount = Math.max(0, room.amenities.length - highlights.length);
  const isFeatured = room.type === RoomTypeEnum.VILLA || room.type === RoomTypeEnum.LUXURY_SUITE;
  const prompt = buildRoomInquiryPrompt(room);

  return (
    <RoomCardItem>
      <RoomPhotoTrigger
        type="button"
        aria-label={`${ROOMS_SECTION.detailsCta}: ${room.displayNumber} (${room.type})`}
        onClick={() => onOpenDetails(room)}
      >
        {room.firstPhoto ? (
          <RoomCardPhoto
            src={room.firstPhoto}
            alt={`${room.displayNumber} — ${room.type}`}
            sizes="(min-width: 768px) 33vw, 100vw"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          >
            <RoomPhotoScrim aria-hidden="true" />
            <RoomBadgePill $featured={isFeatured}>{room.type}</RoomBadgePill>
            {room.hasDiscount ? <RoomDiscountPhotoPill>{room.discountPercent}% OFF</RoomDiscountPhotoPill> : null}
            {room.photos.length > 0 ? (
              <RoomPhotoCountPill>{ROOMS_SECTION.photosCount(room.photos.length)}</RoomPhotoCountPill>
            ) : null}
            <RoomViewPill>{view.label}</RoomViewPill>
          </RoomCardPhoto>
        ) : (
          <RoomPhotoFallback>{room.displayNumber}</RoomPhotoFallback>
        )}
      </RoomPhotoTrigger>

      <RoomCardBody>
        <RoomCardTopMeta>
          <RoomTagline>{room.type}</RoomTagline>
          <RoomCategoryTag>{category}</RoomCategoryTag>
        </RoomCardTopMeta>

        <RoomTitleRow>
          <RoomCardTitle>{room.displayNumber}</RoomCardTitle>
        </RoomTitleRow>

        {room.price > 0 ? (
          <RoomPricingBlock>
            <RoomOldPriceRow>
              <RoomBoardLabel>Bed &amp; Breakfast</RoomBoardLabel>
              {room.hasDiscount ? (
                <>
                  <RoomOldPrice>{formatCurrency(room.price)}</RoomOldPrice>
                  <RoomDiscountBadge>{room.discountPercent}% OFF</RoomDiscountBadge>
                </>
              ) : null}
            </RoomOldPriceRow>
            <RoomNewPriceRow>
              <RoomNewPrice>{formatCurrency(room.effectivePrice)}</RoomNewPrice>
              <RoomPriceUnit>/ night</RoomPriceUnit>
            </RoomNewPriceRow>
            {room.hasHalfBoard || room.hasFullBoard ? (
              <RoomBoardStrip>
                {room.hasHalfBoard ? (
                  <RoomBoardItem>
                    <RoomBoardName>Half Board (+1 meal)</RoomBoardName>
                    <RoomBoardPrice>{formatCurrency(room.effectiveHalfBoardPrice)} / night</RoomBoardPrice>
                  </RoomBoardItem>
                ) : null}
                {room.hasFullBoard ? (
                  <RoomBoardItem>
                    <RoomBoardName>Full Board (+2 meals)</RoomBoardName>
                    <RoomBoardPrice>{formatCurrency(room.effectiveFullBoardPrice)} / night</RoomBoardPrice>
                  </RoomBoardItem>
                ) : null}
              </RoomBoardStrip>
            ) : null}
          </RoomPricingBlock>
        ) : null}

        <RoomSpecsRow>
          <RoomSpecItem>
            <GuestCapacity maxGuests={room.maxGuests} size={14} />
          </RoomSpecItem>
          <RoomSpecItem>
            <RoomSpecIcon name="bed" size={15} strokeWidth={2} />
            <span>{bed}</span>
          </RoomSpecItem>
          <RoomSpecItem>
            <RoomSpecIcon name="clock" size={15} strokeWidth={2} />
            <span>
              {room.checkIn} · {room.checkOut}
            </span>
          </RoomSpecItem>
        </RoomSpecsRow>

        <RoomCardDetail>{getRoomBlurb(room)}</RoomCardDetail>

        {room.notice ? <RoomNoticeTag>{room.notice}</RoomNoticeTag> : null}

        <RoomTagList>
          {highlights.map((amenity) => (
            <li key={amenity}>
              <RoomTagBadge variant="outline" size="sm">
                {amenity}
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
          <RoomAskButton prompt={prompt}>{ROOMS_SECTION.askXeniaCta}</RoomAskButton>
        </RoomActionsRow>
      </RoomCardBody>
    </RoomCardItem>
  );
}
