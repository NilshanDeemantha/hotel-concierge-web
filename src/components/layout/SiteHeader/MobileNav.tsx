"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { HEADER_TEXT, NAV_LINKS } from "@/content/site";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import {
  MobileMenuToggle,
  MobileNavChevron,
  MobileNavDrawer,
  MobileNavLink,
  MobileNavList,
  MobileNavSurface,
} from "./SiteHeader.styles";

/** Responsive dropdown navigation drawer for mobile and narrow screens. */
export function MobileNav() {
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
          </MobileNavSurface>
        </MobileNavDrawer>
      ) : null}
    </>
  );
}
