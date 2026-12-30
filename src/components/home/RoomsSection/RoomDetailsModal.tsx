"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { Icon } from "@/components/ui/Icon";
import { RoomTypeEnum } from "@/constants/domain";
import { ROOMS_SECTION } from "@/content/home";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import type { Room } from "@/models/Room";
import { formatCurrency } from "@/utils/format";
import { buildRoomInquiryPrompt, getRoomBedLabel, getRoomBlurb, getRoomView } from "@/utils/room-display";
import {
  ModalAmenitiesGrid,
  ModalAmenityCheck,
  ModalAmenityItem,
  ModalBackdrop,
  ModalBoardCard,
  ModalBoardCardMeta,
  ModalBoardCardPrice,
  ModalBoardCardTitle,
  ModalBoardGrid,
  ModalBoardHeading,
  ModalBoardSection,
  ModalCloseButton,
  ModalConciergeBox,
  ModalConciergeIcon,
  ModalContent,
  ModalCounterPill,
  ModalDescription,
  ModalDialog,
  ModalFooter,
  ModalHeroPhoto,
  ModalHeroScrim,
  ModalMetaDivider,
  ModalMetaStrip,
  ModalNavButton,
  ModalNavGroup,
  ModalNewPrice,
  ModalNewPriceRow,
  ModalNoticeBox,
  ModalOldPrice,
  ModalOldPriceRow,
  ModalPhotoRail,
  ModalPhotoThumbButton,
  ModalPhotoThumbImage,
  ModalPriceBlock,
  ModalPrimaryAction,
  ModalRoomPosition,
  ModalRoomStepBtn,
  ModalRoomSwitcher,
  ModalScrollBody,
  ModalSubheading,
  ModalSubheadingRow,
  ModalTitle,
  ModalTitleRow,
  RoomBadgePill,
  RoomDiscountBadge,
  RoomPhotoFallback,
  RoomPriceUnit,
  RoomTagline,
} from "./RoomsSection.styles";

type RoomDetailsModalProps = {
  room: Room;
  position: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
};

/** Accessible quick-look dialog presenting a live room's photos, number, rate, amenities, and Xenia handoff. */
export function RoomDetailsModal({ room, position, total, onPrev, onNext, onClose }: RoomDetailsModalProps) {
  useEscapeKey(true, onClose);

  const [photoState, setPhotoState] = useState<{ roomId: string; index: number }>({
    roomId: room.id,
    index: 0,
  });

  const photos = room.photos;
  const activePhotoIndex =
    photoState.roomId === room.id && photoState.index < photos.length ? photoState.index : 0;
  const activePhoto = photos[activePhotoIndex];
  const hasMultiplePhotos = photos.length > 1;
  const isFeatured = room.type === RoomTypeEnum.VILLA || room.type === RoomTypeEnum.LUXURY_SUITE;
  const view = getRoomView(room);

  const stepPhoto = useCallback(
    (delta: number) => {
      if (photos.length <= 1) return;
      setPhotoState((prev) => {
        const current = prev.roomId === room.id && prev.index < photos.length ? prev.index : 0;
        return {
          roomId: room.id,
          index: (current + delta + photos.length) % photos.length,
        };
      });
    },
    [room.id, photos.length],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        if (hasMultiplePhotos) stepPhoto(-1);
        else if (onPrev) onPrev();
      }
      if (event.key === "ArrowRight") {
        if (hasMultiplePhotos) stepPhoto(1);
        else if (onNext) onNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasMultiplePhotos, stepPhoto, onPrev, onNext]);

  return (
    <ModalBackdrop
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <ModalDialog>
        <ModalCloseButton type="button" aria-label={ROOMS_SECTION.modalClose} onClick={onClose}>
          <Icon name="close" size={18} strokeWidth={2.3} />
        </ModalCloseButton>

        <ModalScrollBody>
          {activePhoto ? (
            <ModalHeroPhoto
              src={activePhoto}
              alt={`${room.displayNumber} (${room.type}) — photo ${activePhotoIndex + 1} of ${photos.length}`}
              sizes="(min-width: 768px) 672px, 100vw"
              priority
            >
              <ModalHeroScrim aria-hidden="true" />
              <RoomBadgePill $featured={isFeatured}>{room.type}</RoomBadgePill>
              <ModalCounterPill>
                Photo {activePhotoIndex + 1} / {photos.length}
              </ModalCounterPill>
              {hasMultiplePhotos ? (
                <ModalNavGroup>
                  <ModalNavButton
                    type="button"
                    aria-label={ROOMS_SECTION.modalPrevPhoto}
                    onClick={() => stepPhoto(-1)}
                  >
                    <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
                  </ModalNavButton>
                  <ModalNavButton
                    type="button"
                    aria-label={ROOMS_SECTION.modalNextPhoto}
                    onClick={() => stepPhoto(1)}
                  >
                    <Icon name="chevronRight" size={18} strokeWidth={2.2} />
                  </ModalNavButton>
                </ModalNavGroup>
              ) : null}
            </ModalHeroPhoto>
          ) : (
            <div className="relative h-56 w-full">
              <RoomPhotoFallback>{room.displayNumber}</RoomPhotoFallback>
              <RoomBadgePill $featured={isFeatured}>{room.type}</RoomBadgePill>
            </div>
          )}

          {hasMultiplePhotos ? (
            <ModalPhotoRail aria-label={`${room.displayNumber} photo gallery`}>
              {photos.map((photo, index) => (
                <ModalPhotoThumbButton
                  key={`${room.id}-photo-${index}`}
                  type="button"
                  $active={index === activePhotoIndex}
                  aria-label={`View photo ${index + 1} of ${photos.length}`}
                  aria-pressed={index === activePhotoIndex}
                  onClick={() => setPhotoState({ roomId: room.id, index })}
                >
                  <ModalPhotoThumbImage
                    src={photo}
                    alt={`${room.displayNumber} photo ${index + 1}`}
                    fill
                    sizes="80px"
                  />
                </ModalPhotoThumbButton>
              ))}
            </ModalPhotoRail>
          ) : null}

          <ModalContent>
            <RoomTagline>{room.type}</RoomTagline>
            <ModalTitleRow>
              <ModalTitle id="room-modal-title">{room.displayNumber}</ModalTitle>
              {room.price > 0 ? (
                <ModalPriceBlock>
                  {room.hasDiscount ? (
                    <ModalOldPriceRow>
                      <ModalOldPrice>{formatCurrency(room.price)}</ModalOldPrice>
                      <RoomDiscountBadge>{room.discountPercent}% OFF</RoomDiscountBadge>
                    </ModalOldPriceRow>
                  ) : null}
                  <ModalNewPriceRow>
                    <ModalNewPrice>{formatCurrency(room.effectivePrice)}</ModalNewPrice>
                    <RoomPriceUnit>BB / night</RoomPriceUnit>
                  </ModalNewPriceRow>
                </ModalPriceBlock>
              ) : null}
            </ModalTitleRow>
            <ModalDescription>{getRoomBlurb(room)}</ModalDescription>

            {room.price > 0 && (room.hasHalfBoard || room.hasFullBoard) ? (
              <ModalBoardSection>
                <ModalBoardHeading>Meal plan rates (per night)</ModalBoardHeading>
                <ModalBoardGrid>
                  <ModalBoardCard $featured>
                    <ModalBoardCardTitle>Bed &amp; Breakfast</ModalBoardCardTitle>
                    <ModalBoardCardPrice>{formatCurrency(room.effectivePrice)}</ModalBoardCardPrice>
                    <ModalBoardCardMeta>
                      {room.hasDiscount
                        ? `${room.discountPercent}% off ${formatCurrency(room.price)} · Breakfast included`
                        : "Breakfast included"}
                    </ModalBoardCardMeta>
                  </ModalBoardCard>
                  {room.hasHalfBoard ? (
                    <ModalBoardCard>
                      <ModalBoardCardTitle>Half Board</ModalBoardCardTitle>
                      <ModalBoardCardPrice>{formatCurrency(room.effectiveHalfBoardPrice)}</ModalBoardCardPrice>
                      <ModalBoardCardMeta>
                        {room.hasDiscount ? "Discounted BB" : "BB"} + {formatCurrency(room.halfBoardMealPrice)} (1 extra meal)
                      </ModalBoardCardMeta>
                    </ModalBoardCard>
                  ) : null}
                  {room.hasFullBoard ? (
                    <ModalBoardCard>
                      <ModalBoardCardTitle>Full Board</ModalBoardCardTitle>
                      <ModalBoardCardPrice>{formatCurrency(room.effectiveFullBoardPrice)}</ModalBoardCardPrice>
                      <ModalBoardCardMeta>
                        {room.hasDiscount ? "Discounted BB" : "BB"} + {formatCurrency(room.fullBoardMealPrice)} (2 extra meals)
                      </ModalBoardCardMeta>
                    </ModalBoardCard>
                  ) : null}
                </ModalBoardGrid>
              </ModalBoardSection>
            ) : null}

            <ModalMetaStrip>
              <GuestCapacity maxGuests={room.maxGuests} size={15} />
              <ModalMetaDivider aria-hidden="true">·</ModalMetaDivider>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="bed" size={15} strokeWidth={2} className="text-brand" />
                <span>{getRoomBedLabel(room)}</span>
              </span>
              <ModalMetaDivider aria-hidden="true">·</ModalMetaDivider>
              <span>{view.label}</span>
              <ModalMetaDivider aria-hidden="true">·</ModalMetaDivider>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="clock" size={15} strokeWidth={2} className="text-brand" />
                <span>
                  Check-in {room.checkIn} · Check-out {room.checkOut}
                </span>
              </span>
            </ModalMetaStrip>

            {room.notice ? (
              <ModalNoticeBox>
                <strong className="font-semibold text-brand">{ROOMS_SECTION.modalNoticeHeading}: </strong>
                {room.notice}
              </ModalNoticeBox>
            ) : null}

            <ModalSubheadingRow>
              <ModalSubheading>{ROOMS_SECTION.modalAmenitiesHeading}</ModalSubheading>
              <Badge variant="brand" size="xs">
                {room.amenities.length} included
              </Badge>
            </ModalSubheadingRow>
            <ModalAmenitiesGrid>
              {room.amenities.map((amenity) => (
                <ModalAmenityItem key={amenity}>
                  <ModalAmenityCheck aria-hidden="true">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </ModalAmenityCheck>
                  <span>{amenity}</span>
                </ModalAmenityItem>
              ))}
            </ModalAmenitiesGrid>

            <ModalConciergeBox>
              <ModalConciergeIcon name="sparkles" size={18} strokeWidth={2} />
              <span>{ROOMS_SECTION.modalBookingNote}</span>
            </ModalConciergeBox>

            <ModalFooter>
              <ModalPrimaryAction prompt={buildRoomInquiryPrompt(room)} onActivate={onClose}>
                {ROOMS_SECTION.modalActionCta(room.number)}
              </ModalPrimaryAction>
              {onPrev && onNext ? (
                <ModalRoomSwitcher>
                  <ModalRoomStepBtn type="button" onClick={onPrev}>
                    <Icon name="chevronLeft" size={15} strokeWidth={2.2} />
                    <span>{ROOMS_SECTION.modalPrev}</span>
                  </ModalRoomStepBtn>
                  <ModalRoomPosition>
                    Room {position} of {total}
                  </ModalRoomPosition>
                  <ModalRoomStepBtn type="button" onClick={onNext}>
                    <span>{ROOMS_SECTION.modalNext}</span>
                    <Icon name="chevronRight" size={15} strokeWidth={2.2} />
                  </ModalRoomStepBtn>
                </ModalRoomSwitcher>
              ) : null}
            </ModalFooter>
          </ModalContent>
        </ModalScrollBody>
      </ModalDialog>
    </ModalBackdrop>
  );
}
