import { FOOTER } from "@/content/home";
import { CONTACT, SITE } from "@/content/site";
import {
  FooterBar,
  FooterBrand,
  FooterContactColumn,
  FooterContactLine,
  FooterContactTitle,
  FooterDisclaimer,
  FooterLink,
  FooterLogo,
  FooterMuted,
} from "./SiteFooter.styles";

export function SiteFooter() {
  return (
    <FooterBar>
      <div>
        <FooterLogo height={104} alt={SITE.fullName} />
        <FooterBrand>{SITE.name}</FooterBrand>
        <FooterMuted>{SITE.location}</FooterMuted>
        <FooterMuted>{FOOTER.copyright}</FooterMuted>
      </div>
      <FooterContactColumn>
        <FooterContactTitle>{FOOTER.contactTitle}</FooterContactTitle>
        <FooterContactLine>{CONTACT.addressLines.join(", ")}</FooterContactLine>
        <FooterContactLine>
          <FooterLink href={CONTACT.phoneHref}>{CONTACT.phone}</FooterLink>
        </FooterContactLine>
        <FooterContactLine>
          <FooterLink href={CONTACT.emailHref}>{CONTACT.email}</FooterLink>
        </FooterContactLine>
      </FooterContactColumn>
      <FooterDisclaimer>{FOOTER.disclaimer}</FooterDisclaimer>
    </FooterBar>
  );
}
