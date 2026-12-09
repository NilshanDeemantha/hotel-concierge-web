"use client";

import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ROOMS_SECTION, type RoomShowcaseItem } from "@/content/home";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import {
  ModalAmenitiesGrid,
  ModalAmenityCheck,
  ModalAmenityItem,
  ModalBackdrop,
  ModalCloseButton,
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
  ModalConciergeBox,
  ModalConciergeIcon,
  ModalPrimaryAction,
  ModalScrollBody,
  ModalSubheading,
  ModalSubheadingRow,
  ModalTitle,
  RoomBadgePill,
  RoomTagline,
} from "./RoomsSection.styles";

type RoomDetailsModalProps = {
  room: RoomShowcaseItem;
  position: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
};

/** Accessible quick-look dialog presenting full room details, amenities, prev/next browsing, and Xenia handoff. */
export function RoomDetailsModal({ room, position, total, onPrev, onNext, onClose }: RoomDetailsModalProps) {
  useEscapeKey(true, onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!onPrev && !onNext) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && onPrev) onPrev();
      if (event.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onPrev, onNext]);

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
        <ModalScrollBody>
          <ModalHeroPhoto src={room.image} alt={room.alt} sizes="(min-width: 768px) 672px, 100vw" priority>
            <ModalHeroScrim aria-hidden="true" />
            <RoomBadgePill $featured={Boolean(room.featured)}>{room.badge}</RoomBadgePill>
            <ModalCloseButton type="button" aria-label={ROOMS_SECTION.modalClose} onClick={onClose}>
              <Icon name="close" size={18} strokeWidth={2.2} />
            </ModalCloseButton>
            <ModalCounterPill>
              {position} / {total}
            </ModalCounterPill>
            {onPrev && onNext ? (
              <ModalNavGroup>
                <ModalNavButton type="button" aria-label={ROOMS_SECTION.modalPrev} onClick={onPrev}>
                  <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
                </ModalNavButton>
                <ModalNavButton type="button" aria-label={ROOMS_SECTION.modalNext} onClick={onNext}>
                  <Icon name="chevronRight" size={18} strokeWidth={2.2} />
                </ModalNavButton>
              </ModalNavGroup>
            ) : null}
          </ModalHeroPhoto>

          <ModalContent>
            <RoomTagline>{room.tagline}</RoomTagline>
            <ModalTitle id="room-modal-title">{room.name}</ModalTitle>
            <ModalDescription>{room.fullDescription}</ModalDescription>

            <ModalMetaStrip>
              <span>{room.bed}</span>
              <ModalMetaDivider aria-hidden="true">·</ModalMetaDivider>
              <span>{room.occupancy}</span>
              <ModalMetaDivider aria-hidden="true">·</ModalMetaDivider>
              <span>{ROOMS_SECTION.modalStayTimes}</span>
            </ModalMetaStrip>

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
              <ModalPrimaryAction prompt={room.prompt} onActivate={onClose}>
                {ROOMS_SECTION.modalActionCta}
              </ModalPrimaryAction>
            </ModalFooter>
          </ModalContent>
        </ModalScrollBody>
      </ModalDialog>
    </ModalBackdrop>
  );
}
