import { ConciergeSection } from "@/components/home/ConciergeSection";
import { ContactSection } from "@/components/home/ContactSection";
import { DiningSection } from "@/components/home/DiningSection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Hero } from "@/components/home/Hero";
import { RoomsSection } from "@/components/home/RoomsSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { GoogleTag } from "@/components/layout/GoogleTag";
import { SiteMain } from "@/styles/elements";

export default function Home() {
  return (
    <SiteMain>
      <GoogleTag />
      <div className="coastal-ambient-bg" aria-hidden="true">
        <span className="coastal-orb coastal-orb-teal" />
        <span className="coastal-orb coastal-orb-gold" />
        <span className="coastal-orb coastal-orb-lagoon" />
        <span className="coastal-orb coastal-orb-coral" />
      </div>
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
