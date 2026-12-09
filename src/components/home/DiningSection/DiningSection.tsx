import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { DINING_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { DiningShowcase } from "./DiningShowcase";

export function DiningSection() {
  return (
    <PageSection id={SECTION_IDS.dining}>
      <SectionHeader
        eyebrow={DINING_SECTION.eyebrow}
        title={DINING_SECTION.title}
        description={DINING_SECTION.description}
      />
      <DiningShowcase meals={DINING_SECTION.meals} />
    </PageSection>
  );
}
