import { SectionHeader } from "@/components/ui/SectionHeader";
import { SECTION_IDS } from "@/constants/routes";
import { CONTACT_SECTION, GETTING_HERE } from "@/content/home";
import { CONTACT } from "@/content/site";
import { PageSection } from "@/styles/elements";
import { CancellationPolicyCard } from "./CancellationPolicyCard";
import { ContactCard } from "./ContactCard";
import {
  ContactDemoNote,
  ContactGrid,
  ContactLink,
  DirectionsButton,
  DirectionsCard,
  DirectionsHow,
  DirectionsItem,
  DirectionsList,
  DirectionsPlace,
  DirectionsTimeBadge,
  DirectionsTitle,
} from "./ContactSection.styles";

export function ContactSection() {
  const copy = CONTACT_SECTION;

  return (
    <PageSection id={SECTION_IDS.contact}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      <ContactGrid>
        <ContactCard icon="pin" label={copy.addressLabel}>
          {CONTACT.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </ContactCard>
        <ContactCard icon="phone" label={copy.phoneLabel}>
          <ContactLink href={CONTACT.phoneHref}>{CONTACT.phone}</ContactLink>
        </ContactCard>
        <ContactCard icon="email" label={copy.emailLabel}>
          <ContactLink href={CONTACT.emailHref} $wrap>
            {CONTACT.email}
          </ContactLink>
        </ContactCard>
        <ContactCard icon="clock" label={copy.timesLabel}>
          <p>
            {copy.checkInLabel}: {CONTACT.checkIn}
          </p>
          <p>
            {copy.checkOutLabel}: {CONTACT.checkOut}
          </p>
          <p>
            {copy.receptionLabel}: {CONTACT.reception}
          </p>
        </ContactCard>
      </ContactGrid>

      <DirectionsCard variant="featureCard">
        <div>
          <DirectionsTitle>{copy.gettingHereTitle}</DirectionsTitle>
          <DirectionsList>
            {GETTING_HERE.map((item) => (
              <DirectionsItem key={item.place}>
                <DirectionsTimeBadge variant="brand" size="sm">
                  {item.time}
                </DirectionsTimeBadge>
                <DirectionsPlace>{item.place}</DirectionsPlace>
                <DirectionsHow>{item.how}</DirectionsHow>
              </DirectionsItem>
            ))}
          </DirectionsList>
        </div>
        <DirectionsButton href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer">
          {copy.directionsCta}
        </DirectionsButton>
      </DirectionsCard>

      <CancellationPolicyCard />

      <ContactDemoNote>{copy.demoNote}</ContactDemoNote>
    </PageSection>
  );
}
