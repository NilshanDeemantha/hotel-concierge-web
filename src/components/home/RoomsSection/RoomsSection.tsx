import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { ROOMS, ROOMS_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { RoomCard } from "./RoomCard";
import { RoomsGrid } from "./RoomsSection.styles";

export function RoomsSection() {
  return (
    <PageSection id={SECTION_IDS.rooms}>
      <SectionHeader {...ROOMS_SECTION} />
      <RoomsGrid>
        {ROOMS.map((room) => (
          <RoomCard key={room.name} room={room} />
        ))}
      </RoomsGrid>
    </PageSection>
  );
}
