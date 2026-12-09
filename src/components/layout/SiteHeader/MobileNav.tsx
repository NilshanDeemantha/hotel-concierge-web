"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import { HEADER_TEXT, NAV_LINKS } from "@/content/site";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useAuth } from "@/providers/AuthProvider";
import { signOutUser } from "@/services/auth.service";
import {
  MobileAdminBannerLeft,
  MobileAdminBannerLink,
  MobileMenuToggle,
  MobileNavChevron,
  MobileNavDivider,
  MobileNavDrawer,
  MobileNavLink,
  MobileNavList,
  MobileNavSurface,
  MobileSignOutButton,
} from "./SiteHeader.styles";

/** Responsive dropdown navigation drawer for mobile and narrow screens. */
export function MobileNav() {
  const { user, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEscapeKey(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (toggleRef.current?.contains(target) || drawerRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  return (
    <>
      <MobileMenuToggle
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-site-nav"
        aria-label={HEADER_TEXT.mobileMenuToggle}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2.1} />
      </MobileMenuToggle>

      {open ? (
        <MobileNavDrawer ref={drawerRef} id="mobile-site-nav" aria-label={HEADER_TEXT.mainNavLabel}>
          <MobileNavSurface>
            {isAdmin === true ? (
              <MobileAdminBannerLink href={ROUTES.admin} onClick={() => setOpen(false)}>
                <MobileAdminBannerLeft>
                  <Icon name="shield" size={17} strokeWidth={2.2} />
                  <span>{HEADER_TEXT.backToAdmin}</span>
                </MobileAdminBannerLeft>
                <Icon name="arrowRight" size={16} strokeWidth={2.2} />
              </MobileAdminBannerLink>
            ) : null}
            <MobileNavList>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <MobileNavLink href={link.href} onClick={() => setOpen(false)}>
                    <span>{link.label}</span>
                    <MobileNavChevron aria-hidden="true">
                      <Icon name="chevronRight" size={16} strokeWidth={2} />
                    </MobileNavChevron>
                  </MobileNavLink>
                </li>
              ))}
            </MobileNavList>
            {user && isAdmin === true ? (
              <>
                <MobileNavDivider />
                <MobileSignOutButton
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    void signOutUser();
                  }}
                >
                  <Icon name="logOut" size={15} strokeWidth={2.1} />
                  <span>{HEADER_TEXT.signOut}</span>
                </MobileSignOutButton>
              </>
            ) : null}
          </MobileNavSurface>
        </MobileNavDrawer>
      ) : null}
    </>
  );
}
