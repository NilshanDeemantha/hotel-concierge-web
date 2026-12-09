import { FOOTER } from "@/content/home";
import { CONTACT, NAV_LINKS, SITE } from "@/content/site";
import {
  FooterBar,
  FooterBrand,
  FooterColumn,
  FooterColumnTitle,
  FooterContactLine,
  FooterDisclaimer,
  FooterLink,
  FooterLogo,
  FooterMuted,
  FooterNavLink,
  FooterNavList,
} from "./SiteFooter.styles";

export function SiteFooter() {
  return (
    <FooterBar>
      <div>
        <FooterLogo height={96} alt={SITE.fullName} />
        <FooterBrand>{SITE.name}</FooterBrand>
        <FooterMuted>{SITE.location}</FooterMuted>
        <FooterMuted>{FOOTER.copyright}</FooterMuted>
      </div>

      <FooterColumn>
        <FooterColumnTitle>{FOOTER.exploreTitle}</FooterColumnTitle>
        <FooterNavList>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <FooterNavLink href={link.href}>{link.label}</FooterNavLink>
            </li>
          ))}
        </FooterNavList>
      </FooterColumn>

      <FooterColumn>
        <FooterColumnTitle>{FOOTER.contactTitle}</FooterColumnTitle>
        <FooterContactLine>{CONTACT.addressLines.join(", ")}</FooterContactLine>
        <FooterContactLine>
          <FooterLink href={CONTACT.phoneHref}>{CONTACT.phone}</FooterLink>
        </FooterContactLine>
        <FooterContactLine>
          <FooterLink href={CONTACT.emailHref}>{CONTACT.email}</FooterLink>
        </FooterContactLine>
      </FooterColumn>

      <FooterDisclaimer>{FOOTER.disclaimer}</FooterDisclaimer>
    </FooterBar>
  );
}
