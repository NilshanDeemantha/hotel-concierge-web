import { RoomServiceDashboard } from "@/components/room-service/RoomServiceDashboard";
import { AdminContainer } from "@/styles/elements";

/** The Room Service & Minibar area (`/rms`): shares the Liquid Glass dashboard shell with a single navigation menu. */
export default function RoomServiceLayout({ children }: LayoutProps<"/">) {
  return (
    <AdminContainer>
      <RoomServiceDashboard>{children}</RoomServiceDashboard>
    </AdminContainer>
  );
}
