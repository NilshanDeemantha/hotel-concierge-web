import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { EXPERIENCES, EXPERIENCES_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { ExperiencesShowcase } from "./ExperiencesShowcase";

export function ExperiencesSection() {
  return (
    <PageSection id={SECTION_IDS.experiences}>
      <SectionHeader
        eyebrow={EXPERIENCES_SECTION.eyebrow}
        title={EXPERIENCES_SECTION.title}
        description={EXPERIENCES_SECTION.description}
      />
      <ExperiencesShowcase items={EXPERIENCES} />
    </PageSection>
  );
}
