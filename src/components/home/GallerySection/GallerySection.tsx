import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { GALLERY, GALLERY_SECTION } from "@/content/home";
import { PageSection } from "@/styles/elements";
import { GallerySlider } from "./GallerySlider";

export function GallerySection() {
  const { eyebrow, title, description } = GALLERY_SECTION;
  return (
    <PageSection id={SECTION_IDS.gallery}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <GallerySlider photos={GALLERY} />
    </PageSection>
  );
}
