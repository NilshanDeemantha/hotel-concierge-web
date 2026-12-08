import Link from "next/link";
import { HEADER_TEXT, NAV_LINKS } from "@/content/site";
import { MainNavBar } from "./SiteHeader.styles";

export function MainNav() {
  return (
    <MainNavBar aria-label={HEADER_TEXT.mainNavLabel}>
      {NAV_LINKS.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </MainNavBar>
  );
}
