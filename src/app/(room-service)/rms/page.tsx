import type { Metadata } from "next";
import { RoomsTab } from "@/components/room-service/RoomsTab";
import { ROOM_SERVICE_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ROOM_SERVICE_TEXT.sectionTitle };

export default function Page() {
  return <RoomsTab />;
}
