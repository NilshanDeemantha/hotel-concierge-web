import { ConciergeSection } from "@/components/home/ConciergeSection";
import { ContactSection } from "@/components/home/ContactSection";
import { DiningSection } from "@/components/home/DiningSection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Hero } from "@/components/home/Hero";
import { RoomsSection } from "@/components/home/RoomsSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteMain } from "@/styles/elements";

export default function Home() {
  return (
    <SiteMain>
      <Hero />
      <GallerySection />
      <RoomsSection />
      <DiningSection />
      <ConciergeSection />
      <ExperiencesSection />
      <ContactSection />
      <SiteFooter />
    </SiteMain>
  );
}
