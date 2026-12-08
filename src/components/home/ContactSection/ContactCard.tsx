import { Card } from "@/components/ui/Card";
import type { ContactCardProps } from "./ContactCard.types";
import { ContactCardBody, ContactCardLabel, ContactIcon } from "./ContactSection.styles";

export function ContactCard({ icon, label, children }: ContactCardProps) {
  return (
    <Card as="li" variant="featureCard">
      <ContactIcon name={icon} size={26} strokeWidth={1.8} />
      <ContactCardLabel>{label}</ContactCardLabel>
      <ContactCardBody>{children}</ContactCardBody>
    </Card>
  );
}
