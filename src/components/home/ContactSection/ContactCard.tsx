import type { ContactCardProps } from "./ContactCard.types";
import {
  ContactCardBody,
  ContactCardFrame,
  ContactCardLabel,
  ContactIcon,
  ContactIconBadge,
} from "./ContactSection.styles";

export function ContactCard({ icon, label, children }: ContactCardProps) {
  return (
    <ContactCardFrame as="li" variant="featureCard">
      <ContactIconBadge aria-hidden="true">
        <ContactIcon name={icon} size={22} strokeWidth={1.8} />
      </ContactIconBadge>
      <ContactCardLabel>{label}</ContactCardLabel>
      <ContactCardBody>{children}</ContactCardBody>
    </ContactCardFrame>
  );
}
