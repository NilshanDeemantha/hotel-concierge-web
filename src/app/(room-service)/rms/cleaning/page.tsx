import type { Metadata } from "next";
import { RoomCleaningTab } from "@/components/room-service/RoomCleaningTab";
import { ROOM_SERVICE_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ROOM_SERVICE_TEXT.cleaningTitle };

export default function Page() {
  return <RoomCleaningTab />;
}
