import type { Metadata } from "next";
import { RoomServiceBookingsTab } from "@/components/room-service/RoomServiceBookingsTab";
import { ROOM_SERVICE_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ROOM_SERVICE_TEXT.pageTitle };

export default function Page() {
  return <RoomServiceBookingsTab />;
}
