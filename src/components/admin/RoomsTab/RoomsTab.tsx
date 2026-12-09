"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import {
  AdminSearchInput,
  AdminStatCard,
  AdminStatePanel,
  AdminStatsGrid,
  AdminToolbar,
} from "@/components/admin/AdminPrimitives";
import { AvailabilityPanel } from "@/components/admin/AvailabilityPanel";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills, type FilterOption } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_TEXT } from "@/content/admin/common";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { useRooms } from "@/hooks/admin/useAdminData";
import { useHeaderSlot } from "@/hooks/admin/useHeaderSlot";
import { Room } from "@/models/Room";
import { formatCurrency } from "@/utils/format";
import { getRoomCategory } from "@/utils/room-display";
import { RoomForm } from "./RoomForm";
import { RoomListCard } from "./RoomListCard";
import { AddRoomButton, RoomGrid, RoomsStack } from "./RoomsTab.styles";
import { useRoomEditor } from "./useRoomEditor";

type AdminRoomFilter = "active" | "all" | "rooms" | "suites" | "inactive";

const ROOM_FILTERS: ReadonlyArray<{ value: AdminRoomFilter; label: string }> = [
  { value: "active", label: ROOMS_TEXT.filters.active },
  { value: "all", label: ROOMS_TEXT.filters.all },
  { value: "rooms", label: ROOMS_TEXT.filters.rooms },
  { value: "suites", label: ROOMS_TEXT.filters.suites },
  { value: "inactive", label: ROOMS_TEXT.filters.inactive },
];

function matchesAdminRoomFilter(room: Room, filter: AdminRoomFilter): boolean {
  if (filter === "all") return true;
  if (filter === "active") return room.active;
  if (filter === "inactive") return !room.active;
  if (!room.active) return false;
  const category = getRoomCategory(room.type);
  return filter === "rooms" ? category === "room" : category === "suite" || category === "villa";
}

export function RoomsTab() {
  const list = useRooms();
  const headerSlot = useHeaderSlot();
  const editor = useRoomEditor();
  const [availabilityRoom, setAvailabilityRoom] = useState<Room>();
  const [filter, setFilter] = useState<AdminRoomFilter>("active");
  const [search, setSearch] = useState("");

  if (editor.editing) {
    const isExisting = Boolean(list.data?.some((room) => room.id === editor.editing?.id));
    return (
      <RoomForm
        room={editor.editing}
        isExisting={isExisting}
        saving={editor.saving}
        uploadingCount={editor.uploadingCount}
        onPatch={editor.patchRoom}
        onSelectType={editor.selectRoomType}
        onApplyDefaults={editor.applyDefaultAmenities}
        onToggleAmenity={editor.toggleAmenity}
        onAddPhotos={editor.addPhotos}
        onRemovePhoto={editor.removePhoto}
        onSubmit={editor.submitRoom}
        onCancel={editor.closeEditor}
      />
    );
  }

  if (availabilityRoom) {
    return <AvailabilityPanel room={availabilityRoom} onClose={() => setAvailabilityRoom(undefined)} />;
  }

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <AdminStatePanel icon="bed" role="status" message={ADMIN_TEXT.loading} />;

  const activeRooms = list.data.filter((room) => room.active);
  const inactiveRooms = list.data.filter((room) => !room.active);
  const totalCapacity = activeRooms.reduce((sum, room) => sum + room.maxGuests, 0);
  const activePrices = activeRooms.map((room) => room.effectivePrice).filter((price) => price > 0);
  const rateRange =
    activePrices.length > 0
      ? `${formatCurrency(Math.min(...activePrices))} – ${Math.max(...activePrices).toLocaleString("en-LK")}`
      : "—";

  const filterOptions: FilterOption<AdminRoomFilter>[] = ROOM_FILTERS.map((option) => ({
    ...option,
    count: list.data!.filter((room) => matchesAdminRoomFilter(room, option.value)).length,
  }));

  const query = search.trim().toLowerCase();
  const visibleRooms = list.data.filter((room) => {
    if (!matchesAdminRoomFilter(room, filter)) return false;
    if (!query) return true;
    return (
      room.number.toLowerCase().includes(query) ||
      room.displayNumber.toLowerCase().includes(query) ||
      room.name.toLowerCase().includes(query) ||
      room.type.toLowerCase().includes(query)
    );
  });

  return (
    <RoomsStack>
      {headerSlot
        ? createPortal(
            <AddRoomButton type="button" onClick={() => editor.openEditor(Room.create())}>
              <Icon name="plus" size={16} strokeWidth={2.4} />
              <span>{ROOMS_TEXT.add}</span>
            </AddRoomButton>,
            headerSlot,
          )
        : null}

      <AdminStatsGrid>
        <AdminStatCard icon="bed" value={activeRooms.length} label={ROOMS_TEXT.statActive} tone="brand" />
        <AdminStatCard
          icon="shield"
          value={inactiveRooms.length}
          label={ROOMS_TEXT.statInactive}
          tone={inactiveRooms.length > 0 ? "warning" : "brand"}
        />
        <AdminStatCard icon="users" value={`${totalCapacity} guests`} label={ROOMS_TEXT.statCapacity} tone="ok" />
        <AdminStatCard icon="priceTag" value={rateRange} label={ROOMS_TEXT.statRateRange} tone="accent" />
      </AdminStatsGrid>

      {list.data.length === 0 ? (
        <AdminStatePanel icon="bed" message={ROOMS_TEXT.empty} />
      ) : (
        <>
          <AdminToolbar>
            <FilterPills
              label={ROOMS_TEXT.filterLabel}
              options={filterOptions}
              value={filter}
              onChange={setFilter}
            />
            <AdminSearchInput
              value={search}
              placeholder={ROOMS_TEXT.searchPlaceholder}
              ariaLabel={ROOMS_TEXT.searchLabel}
              onChange={setSearch}
            />
          </AdminToolbar>

          {visibleRooms.length === 0 ? (
            <AdminStatePanel icon="bed" message={ROOMS_TEXT.emptyFilter} />
          ) : (
            <RoomGrid aria-label={ROOMS_TEXT.listLabel}>
              {visibleRooms.map((room) => (
                <RoomListCard
                  key={room.id}
                  room={room}
                  onEdit={editor.openEditor}
                  onOpenAvailability={setAvailabilityRoom}
                />
              ))}
            </RoomGrid>
          )}
        </>
      )}
    </RoomsStack>
  );
}
