"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_PATHS, ROUTES } from "@/constants/routes";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { useNeedsAdminCount } from "@/hooks/admin/useAdminData";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { signOutUser } from "@/services/auth.service";
import type { AdminSection } from "@/types/admin";
import {
  SidebarBackdrop,
  SidebarDrawer,
  SidebarFooter,
  SidebarMenuToggle,
  SidebarNav,
  SidebarNavLink,
  SidebarRoot,
  SidebarTitle,
  SidebarUserEmail,
  WaitingCountBadge,
} from "./AdminSidebar.styles";
import type { AdminSidebarProps } from "./AdminSidebar.types";

const ADMIN_SECTIONS = Object.keys(ADMIN_TEXT.sections) as AdminSection[];

/** Admin navigation: sticky left column on wide viewports, slide-over drawer on narrow screens. */
export function AdminSidebar({ section }: AdminSidebarProps) {
  const user = useAuthUser();
  const waitingCount = useNeedsAdminCount(true);
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const closeMenu = useCallback(() => setOpen(false), []);
  useEscapeKey(open, closeMenu);

  function handleSignOut() {
    signOutUser().then(
      () => router.replace(ROUTES.login),
      () => toast.error(ADMIN_TEXT.signOutFailed),
    );
  }

  return (
    <SidebarRoot>
      <SidebarMenuToggle
        type="button"
        aria-label={ADMIN_TEXT.menu}
        aria-expanded={open}
        aria-controls="admin-menu"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <Icon name="menu" size={22} />
      </SidebarMenuToggle>

      {open ? <SidebarBackdrop type="button" tabIndex={-1} aria-hidden="true" onClick={closeMenu} /> : null}

      <SidebarDrawer id="admin-menu" $open={open}>
        <SidebarTitle>{ADMIN_TEXT.title}</SidebarTitle>
        <SidebarNav aria-label={ADMIN_TEXT.navLabel}>
          {ADMIN_SECTIONS.map((key) => {
            const active = section === key;
            return (
              <SidebarNavLink
                key={key}
                href={ADMIN_PATHS[key]}
                aria-current={active ? "page" : undefined}
                $active={active}
                onClick={closeMenu}
              >
                {ADMIN_TEXT.sections[key]}
                {key === "conversations" && waitingCount > 0 ? (
                  <WaitingCountBadge
                    variant="danger"
                    size="xs"
                    title={CONVERSATIONS_TEXT.needsReplyCount(waitingCount)}
                    aria-label={CONVERSATIONS_TEXT.needsReplyCount(waitingCount)}
                  >
                    {waitingCount}
                  </WaitingCountBadge>
                ) : null}
              </SidebarNavLink>
            );
          })}
        </SidebarNav>

        <SidebarFooter>
          {user?.email ? <SidebarUserEmail>{user.email}</SidebarUserEmail> : null}
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            {ADMIN_TEXT.signOut}
          </Button>
        </SidebarFooter>
      </SidebarDrawer>
    </SidebarRoot>
  );
}
