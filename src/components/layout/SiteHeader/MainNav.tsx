import { HEADER_TEXT, NAV_LINKS } from "@/content/site";
import { MainNavBar, MainNavLink } from "./SiteHeader.styles";

export function MainNav() {
  return (
    <MainNavBar aria-label={HEADER_TEXT.mainNavLabel}>
      {NAV_LINKS.map((link) => (
        <MainNavLink key={link.href} href={link.href}>
          {link.label}
        </MainNavLink>
      ))}
    </MainNavBar>
  );
}
