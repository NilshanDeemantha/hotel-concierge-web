"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { HEADER_TEXT, NAV_LINKS } from "@/content/site";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { MobileMenuToggle, MobileNavDrawer, MobileNavLink, MobileNavList } from "./SiteHeader.styles";

/** Responsive dropdown navigation drawer for mobile and narrow screens. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEscapeKey(open, () => setOpen(false));

  return (
    <>
      <MobileMenuToggle
        type="button"
        aria-expanded={open}
        aria-controls="mobile-site-nav"
        aria-label={HEADER_TEXT.mobileMenuToggle}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2.1} />
      </MobileMenuToggle>

      {open ? (
        <MobileNavDrawer id="mobile-site-nav" aria-label={HEADER_TEXT.mainNavLabel}>
          <MobileNavList>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <MobileNavLink href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </MobileNavLink>
              </li>
            ))}
          </MobileNavList>
        </MobileNavDrawer>
      ) : null}
    </>
  );
}
