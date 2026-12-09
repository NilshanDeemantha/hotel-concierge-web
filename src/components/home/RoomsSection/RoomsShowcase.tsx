"use client";

import { useState } from "react";
import { FilterPills } from "@/components/ui/FilterPills";
import { GuestCapacity } from "@/components/ui/GuestCapacity";
import { Icon } from "@/components/ui/Icon";
import { ROOMS_SECTION, type RoomFilterKey, type RoomViewMode } from "@/content/home";
import { usePublicRooms } from "@/hooks/usePublicRooms";
import { formatCurrency } from "@/utils/format";
import {
  buildRoomInquiryPrompt,
  getRoomBedLabel,
  getRoomHighlights,
  getRoomView,
  matchesPublicRoomFilter,
} from "@/utils/room-display";
import { RoomCard } from "./RoomCard";
import { RoomDetailsModal } from "./RoomDetailsModal";
import {
  CompareActions,
  CompareAskButton,
  CompareBadge,
  CompareBedText,
  CompareBoardSummary,
  CompareCell,
  CompareDetailsButton,
  CompareDiscountPill,
  CompareHeadCell,
  CompareHeadRow,
  CompareHighlightsList,
  CompareMobileActions,
  CompareMobileBoardItem,
  CompareMobileBoardLabel,
  CompareMobileBoardPrice,
  CompareMobileBoardRow,
  CompareMobileOldPriceRow,
  CompareMobilePriceBox,
  CompareMobilePriceUnit,
  CompareMobileRoomBtn,
  CompareMobileRow,
  CompareMobileShell,
  CompareMobileSpec,
  CompareMobileSpecs,
  CompareMobileTop,
  CompareOldPrice,
  CompareOldPriceRow,
  ComparePrice,
  CompareRoomButton,
  CompareRoomName,
  CompareRoomSub,
  CompareRow,
  CompareTable,
  CompareTableScroller,
  CompareTableShell,
  CompareThumb,
  CompareTimes,
  RoomSpecIcon,
  RoomsCountNote,
  RoomsFilterBar,
  RoomsGrid,
  RoomSkeletonBody,
  RoomSkeletonCard,
  RoomSkeletonLine,
  RoomSkeletonPhoto,
  RoomsRetryButton,
  RoomsStateCard,
  RoomsStateText,
  RoomsToolbarRight,
  ViewModeButton,
  ViewModeGroup,
} from "./RoomsSection.styles";

/** Live Firestore-backed room filter bar, card/comparison switcher, and multi-photo details modal. */
export function RoomsShowcase() {
  const { rooms, loading, error, retry } = usePublicRooms();
  const [filter, setFilter] = useState<RoomFilterKey>("all");
  const [viewMode, setViewMode] = useState<RoomViewMode>("cards");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  if (loading) {
    return (
      <RoomsGrid aria-label={ROOMS_SECTION.loading}>
        {[0, 1, 2].map((index) => (
          <RoomSkeletonCard key={index}>
            <RoomSkeletonPhoto />
            <RoomSkeletonBody>
              <RoomSkeletonLine className="w-28" />
              <RoomSkeletonLine className="h-6 w-44" />
              <RoomSkeletonLine className="w-full" />
              <RoomSkeletonLine className="w-3/4" />
            </RoomSkeletonBody>
          </RoomSkeletonCard>
        ))}
      </RoomsGrid>
    );
  }

  if (error) {
    return (
      <RoomsStateCard role="alert">
        <RoomsStateText>{error}</RoomsStateText>
        <RoomsRetryButton type="button" variant="outline" size="sm" onClick={retry}>
          {ROOMS_SECTION.retry}
        </RoomsRetryButton>
      </RoomsStateCard>
    );
  }

  if (rooms.length === 0) {
    return (
      <RoomsStateCard>
        <RoomsStateText>{ROOMS_SECTION.empty}</RoomsStateText>
      </RoomsStateCard>
    );
  }

  const filterOptions = ROOMS_SECTION.filters.map((option) => ({
    ...option,
    count: rooms.filter((room) => matchesPublicRoomFilter(room, option.value)).length,
  }));

  const visibleRooms = rooms.filter((room) => matchesPublicRoomFilter(room, filter));
  const selectedIndex = selectedRoomId ? visibleRooms.findIndex((room) => room.id === selectedRoomId) : -1;
  const selectedRoom = selectedIndex >= 0 ? visibleRooms[selectedIndex] : null;

  function stepModal(delta: number) {
    if (selectedIndex < 0 || visibleRooms.length === 0) return;
    const nextIndex = (selectedIndex + delta + visibleRooms.length) % visibleRooms.length;
    setSelectedRoomId(visibleRooms[nextIndex].id);
  }

  return (
    <>
      <RoomsFilterBar>
        <FilterPills
          label={ROOMS_SECTION.filterLabel}
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />

        <RoomsToolbarRight>
          <RoomsCountNote aria-live="polite">
            {visibleRooms.length} of {rooms.length} rooms
          </RoomsCountNote>
          <ViewModeGroup role="group" aria-label={ROOMS_SECTION.viewModeLabel}>
            <ViewModeButton
              type="button"
              aria-pressed={viewMode === "cards"}
              $active={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
            >
              <Icon name="grid" size={14} strokeWidth={2.1} />
              <span>{ROOMS_SECTION.viewCards}</span>
            </ViewModeButton>
            <ViewModeButton
              type="button"
              aria-pressed={viewMode === "compare"}
              $active={viewMode === "compare"}
              onClick={() => setViewMode("compare")}
            >
              <Icon name="columns" size={14} strokeWidth={2.1} />
              <span>{ROOMS_SECTION.viewCompare}</span>
            </ViewModeButton>
          </ViewModeGroup>
        </RoomsToolbarRight>
      </RoomsFilterBar>

      {viewMode === "cards" ? (
        <RoomsGrid>
          {visibleRooms.map((room) => (
            <RoomCard key={room.id} room={room} onOpenDetails={(picked) => setSelectedRoomId(picked.id)} />
          ))}
        </RoomsGrid>
      ) : (
        <>
          <CompareMobileShell aria-label="Room comparison">
            {visibleRooms.map((room) => {
              const view = getRoomView(room);
              const highlights = getRoomHighlights(room, 3, true);
              return (
                <CompareMobileRow key={room.id}>
                  <CompareMobileTop>
                    <CompareMobileRoomBtn type="button" onClick={() => setSelectedRoomId(room.id)}>
                      {room.firstPhoto ? (
                        <CompareThumb src={room.firstPhoto} alt={`${room.displayNumber} — ${room.type}`} sizes="80px" />
                      ) : null}
                      <div className="min-w-0">
                        <CompareRoomName>{room.displayNumber}</CompareRoomName>
                        <CompareRoomSub>{room.type}</CompareRoomSub>
                      </div>
                    </CompareMobileRoomBtn>
                    <CompareMobilePriceBox>
                      {room.hasDiscount ? (
                        <CompareMobileOldPriceRow>
                          <CompareOldPrice>{formatCurrency(room.price)}</CompareOldPrice>
                          <CompareDiscountPill>{room.discountPercent}% OFF</CompareDiscountPill>
                        </CompareMobileOldPriceRow>
                      ) : null}
                      <ComparePrice>{formatCurrency(room.effectivePrice)}</ComparePrice>
                      <CompareMobilePriceUnit>BB / night</CompareMobilePriceUnit>
                    </CompareMobilePriceBox>
                  </CompareMobileTop>

                  {room.hasHalfBoard || room.hasFullBoard ? (
                    <CompareMobileBoardRow>
                      {room.hasHalfBoard ? (
                        <CompareMobileBoardItem>
                          <CompareMobileBoardLabel>Half Board</CompareMobileBoardLabel>
                          <CompareMobileBoardPrice>
                            {formatCurrency(room.effectiveHalfBoardPrice)}
                          </CompareMobileBoardPrice>
                        </CompareMobileBoardItem>
                      ) : null}
                      {room.hasFullBoard ? (
                        <CompareMobileBoardItem>
                          <CompareMobileBoardLabel>Full Board</CompareMobileBoardLabel>
                          <CompareMobileBoardPrice>
                            {formatCurrency(room.effectiveFullBoardPrice)}
                          </CompareMobileBoardPrice>
                        </CompareMobileBoardItem>
                      ) : null}
                    </CompareMobileBoardRow>
                  ) : null}

                  <CompareMobileSpecs>
                    <CompareMobileSpec>
                      <GuestCapacity maxGuests={room.maxGuests} size={13} />
                    </CompareMobileSpec>
                    <CompareMobileSpec>
                      <RoomSpecIcon name="bed" size={14} strokeWidth={2} />
                      <span>{getRoomBedLabel(room)}</span>
                    </CompareMobileSpec>
                    <CompareMobileSpec>
                      <RoomSpecIcon name="clock" size={14} strokeWidth={2} />
                      <span>
                        {room.checkIn} – {room.checkOut}
                      </span>
                    </CompareMobileSpec>
                    <CompareBadge variant={view.key === "sea" ? "brand" : "outline"} size="xs">
                      {view.label}
                    </CompareBadge>
                  </CompareMobileSpecs>

                  <CompareHighlightsList>
                    {highlights.map((amenity) => (
                      <CompareBadge key={amenity} variant="outline" size="xs">
                        {amenity}
                      </CompareBadge>
                    ))}
                    <CompareBadge variant="brand" size="xs">
                      {room.amenities.length} amenities
                    </CompareBadge>
                  </CompareHighlightsList>

                  <CompareMobileActions>
                    <CompareDetailsButton type="button" onClick={() => setSelectedRoomId(room.id)}>
                      {ROOMS_SECTION.detailsCta}
                    </CompareDetailsButton>
                    <CompareAskButton prompt={buildRoomInquiryPrompt(room)}>
                      {ROOMS_SECTION.askXeniaCta}
                    </CompareAskButton>
                  </CompareMobileActions>
                </CompareMobileRow>
              );
            })}
          </CompareMobileShell>

          <CompareTableShell>
            <CompareTableScroller>
              <CompareTable>
                <thead>
                  <CompareHeadRow>
                    <CompareHeadCell scope="col">Room</CompareHeadCell>
                    <CompareHeadCell scope="col">Rate / night</CompareHeadCell>
                    <CompareHeadCell scope="col">Guests, bed &amp; view</CompareHeadCell>
                    <CompareHeadCell scope="col">Included highlights</CompareHeadCell>
                    <CompareHeadCell scope="col" className="text-right">
                      Actions
                    </CompareHeadCell>
                  </CompareHeadRow>
                </thead>
                <tbody>
                  {visibleRooms.map((room) => {
                    const view = getRoomView(room);
                    const highlights = getRoomHighlights(room, 3, true);
                    return (
                      <CompareRow key={room.id}>
                        <CompareCell>
                          <CompareRoomButton type="button" onClick={() => setSelectedRoomId(room.id)}>
                            {room.firstPhoto ? (
                              <CompareThumb
                                src={room.firstPhoto}
                                alt={`${room.displayNumber} — ${room.type}`}
                                sizes="80px"
                              />
                            ) : null}
                            <div>
                              <CompareRoomName>{room.displayNumber}</CompareRoomName>
                              <CompareRoomSub>{room.type}</CompareRoomSub>
                            </div>
                          </CompareRoomButton>
                        </CompareCell>
                        <CompareCell>
                          {room.hasDiscount ? (
                            <CompareOldPriceRow>
                              <CompareOldPrice>{formatCurrency(room.price)}</CompareOldPrice>
                              <CompareDiscountPill>{room.discountPercent}% OFF</CompareDiscountPill>
                            </CompareOldPriceRow>
                          ) : null}
                          <ComparePrice>{formatCurrency(room.effectivePrice)}</ComparePrice>
                          {room.hasHalfBoard || room.hasFullBoard ? (
                            <CompareBoardSummary>
                              {room.hasHalfBoard ? `HB ${formatCurrency(room.effectiveHalfBoardPrice)}` : null}
                              {room.hasHalfBoard && room.hasFullBoard ? " · " : null}
                              {room.hasFullBoard ? `FB ${formatCurrency(room.effectiveFullBoardPrice)}` : null}
                            </CompareBoardSummary>
                          ) : null}
                          <CompareTimes>
                            {room.checkIn} – {room.checkOut}
                          </CompareTimes>
                        </CompareCell>
                        <CompareCell>
                          <CompareBedText>{getRoomBedLabel(room)}</CompareBedText>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <CompareBadge variant="outline" size="xs">
                              <GuestCapacity maxGuests={room.maxGuests} size={12} />
                            </CompareBadge>
                            <CompareBadge variant={view.key === "sea" ? "brand" : "outline"} size="xs">
                              {view.label}
                            </CompareBadge>
                          </div>
                        </CompareCell>
                        <CompareCell>
                          <CompareHighlightsList>
                            {highlights.map((amenity) => (
                              <CompareBadge key={amenity} variant="outline" size="xs">
                                {amenity}
                              </CompareBadge>
                            ))}
                            <CompareBadge variant="brand" size="xs">
                              {room.amenities.length} amenities
                            </CompareBadge>
                          </CompareHighlightsList>
                        </CompareCell>
                        <CompareCell>
                          <CompareActions>
                            <CompareDetailsButton type="button" onClick={() => setSelectedRoomId(room.id)}>
                              {ROOMS_SECTION.detailsCta}
                            </CompareDetailsButton>
                            <CompareAskButton prompt={buildRoomInquiryPrompt(room)}>
                              {ROOMS_SECTION.askXeniaCta}
                            </CompareAskButton>
                          </CompareActions>
                        </CompareCell>
                      </CompareRow>
                    );
                  })}
                </tbody>
              </CompareTable>
            </CompareTableScroller>
          </CompareTableShell>
        </>
      )}

      {selectedRoom ? (
        <RoomDetailsModal
          room={selectedRoom}
          position={selectedIndex + 1}
          total={visibleRooms.length}
          onPrev={visibleRooms.length > 1 ? () => stepModal(-1) : undefined}
          onNext={visibleRooms.length > 1 ? () => stepModal(1) : undefined}
          onClose={() => setSelectedRoomId(null)}
        />
      ) : null}
    </>
  );
}
