import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { ROOMS, ROOMS_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { RoomsShowcase } from "./RoomsShowcase";

export function RoomsSection() {
  return (
    <PageSection id={SECTION_IDS.rooms}>
      <SectionHeader
        eyebrow={ROOMS_SECTION.eyebrow}
        title={ROOMS_SECTION.title}
        description={ROOMS_SECTION.description}
      />
      <RoomsShowcase rooms={ROOMS} />
    </PageSection>
  );
}
