"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { AvailabilityPanel } from "@/components/admin/AvailabilityPanel";
import { LoadError } from "@/components/admin/LoadError";
import { Button } from "@/components/ui/Button";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { useRooms } from "@/hooks/admin/useAdminData";
import { useHeaderSlot } from "@/hooks/admin/useHeaderSlot";
import { Room } from "@/models/Room";
import { RoomForm } from "./RoomForm";
import { RoomListCard } from "./RoomListCard";
import { RoomGrid, RoomsStack } from "./RoomsTab.styles";
import { useRoomEditor } from "./useRoomEditor";

export function RoomsTab() {
  const list = useRooms();
  const headerSlot = useHeaderSlot();
  const editor = useRoomEditor();
  const [availabilityRoom, setAvailabilityRoom] = useState<Room>();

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
  if (!list.data) return <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice>;

  return (
    <RoomsStack>
      {headerSlot
        ? createPortal(
            <Button variant="outline" size="sm" onClick={() => editor.openEditor(Room.create())}>
              {ROOMS_TEXT.add}
            </Button>,
            headerSlot,
          )
        : null}

      {list.data.length === 0 ? <StatusNotice>{ROOMS_TEXT.empty}</StatusNotice> : null}

      <RoomGrid aria-label={ROOMS_TEXT.listLabel}>
        {list.data.map((room) => (
          <RoomListCard
            key={room.id}
            room={room}
            onEdit={editor.openEditor}
            onOpenAvailability={setAvailabilityRoom}
          />
        ))}
      </RoomGrid>
    </RoomsStack>
  );
}
