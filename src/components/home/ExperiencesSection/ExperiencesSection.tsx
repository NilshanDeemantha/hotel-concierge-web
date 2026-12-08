import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { EXPERIENCES, EXPERIENCES_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { ExperienceCard } from "./ExperienceCard";
import { ExperiencesGrid } from "./ExperiencesSection.styles";

export function ExperiencesSection() {
  return (
    <PageSection id={SECTION_IDS.experiences}>
      <SectionHeader {...EXPERIENCES_SECTION} />
      <ExperiencesGrid>
        {EXPERIENCES.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </ExperiencesGrid>
    </PageSection>
  );
}
