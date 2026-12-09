"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import {
  ROOMS_SECTION,
  type RoomFilterKey,
  type RoomShowcaseItem,
  type RoomViewMode,
} from "@/content/home";
import { RoomCard } from "./RoomCard";
import { RoomDetailsModal } from "./RoomDetailsModal";
import {
  CompareActions,
  CompareAskButton,
  CompareCell,
  CompareDetailsButton,
  CompareHeadCell,
  CompareHeadRow,
  CompareHighlightsList,
  CompareRoomButton,
  CompareRoomName,
  CompareRoomSub,
  CompareRow,
  CompareTable,
  CompareTableShell,
  CompareThumb,
  RoomsCountNote,
  RoomsFilterBar,
  RoomsGrid,
  RoomsToolbarRight,
  ViewModeButton,
  ViewModeGroup,
} from "./RoomsSection.styles";

type RoomsShowcaseProps = {
  rooms: readonly RoomShowcaseItem[];
};

function matchesRoomFilter(room: RoomShowcaseItem, filter: RoomFilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "rooms") return room.category === "room";
  if (filter === "suites") return room.category === "suite" || room.category === "villa";
  if (filter === "couples") return room.maxGuests === 2;
  if (filter === "family") return room.maxGuests >= 4;
  return room.view === filter;
}

/** Interactive room filter bar, card/comparison switcher, and quick-look details modal. */
export function RoomsShowcase({ rooms }: RoomsShowcaseProps) {
  const [filter, setFilter] = useState<RoomFilterKey>("all");
  const [viewMode, setViewMode] = useState<RoomViewMode>("cards");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const filterOptions = ROOMS_SECTION.filters.map((option) => ({
    ...option,
    count: rooms.filter((room) => matchesRoomFilter(room, option.value)).length,
  }));

  const visibleRooms = rooms.filter((room) => matchesRoomFilter(room, filter));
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
            {visibleRooms.length} of {rooms.length} stay tiers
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
        <CompareTableShell>
          <CompareTable>
            <thead>
              <CompareHeadRow>
                <CompareHeadCell scope="col">Stay tier</CompareHeadCell>
                <CompareHeadCell scope="col">Beds &amp; guests</CompareHeadCell>
                <CompareHeadCell scope="col">View</CompareHeadCell>
                <CompareHeadCell scope="col">Standout inclusions</CompareHeadCell>
                <CompareHeadCell scope="col" className="text-right">
                  Actions
                </CompareHeadCell>
              </CompareHeadRow>
            </thead>
            <tbody>
              {visibleRooms.map((room) => (
                <CompareRow key={room.id}>
                  <CompareCell>
                    <CompareRoomButton type="button" onClick={() => setSelectedRoomId(room.id)}>
                      <CompareThumb src={room.image} alt={room.alt} sizes="80px" />
                      <div>
                        <CompareRoomName>{room.name}</CompareRoomName>
                        <CompareRoomSub>{room.badge}</CompareRoomSub>
                      </div>
                    </CompareRoomButton>
                  </CompareCell>
                  <CompareCell>
                    <p className="font-medium text-ink">{room.bed}</p>
                    <p className="mt-0.5 text-xs text-muted">{room.occupancy}</p>
                  </CompareCell>
                  <CompareCell>
                    <Badge variant={room.view === "sea" ? "brand" : "outline"} size="sm">
                      {room.view === "sea" ? "Sea view" : "Garden view"}
                    </Badge>
                  </CompareCell>
                  <CompareCell>
                    <CompareHighlightsList>
                      {room.tags.map((tag) => (
                        <Badge key={tag} variant="outline" size="xs">
                          {tag}
                        </Badge>
                      ))}
                      <Badge variant="brand" size="xs">
                        {room.amenities.length} amenities
                      </Badge>
                    </CompareHighlightsList>
                  </CompareCell>
                  <CompareCell>
                    <CompareActions>
                      <CompareDetailsButton type="button" onClick={() => setSelectedRoomId(room.id)}>
                        {ROOMS_SECTION.detailsCta}
                      </CompareDetailsButton>
                      <CompareAskButton prompt={room.prompt}>{ROOMS_SECTION.askXeniaCta}</CompareAskButton>
                    </CompareActions>
                  </CompareCell>
                </CompareRow>
              ))}
            </tbody>
          </CompareTable>
        </CompareTableShell>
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
