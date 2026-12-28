"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import type { IconName } from "@/constants/icons";
import { ADMIN_SECTION_PERMISSIONS, hasPermission } from "@/constants/permissions";
import { ADMIN_PATHS, ROUTES } from "@/constants/routes";
import { ADMIN_TEXT } from "@/content/admin/common";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { useNeedsAdminCount } from "@/hooks/admin/useAdminData";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useAuth } from "@/providers/AuthProvider";
import { signOutUser } from "@/services/auth.service";
import type { AdminSection } from "@/types/admin";
import {
  LiveSiteLink,
  MobileActionsGroup,
  MobileBrandGroup,
  MobileHeaderPill,
  MobileSectionLabel,
  SidebarAccountCard,
  SidebarAvatar,
  SidebarBackdrop,
  SidebarBrandBlock,
  SidebarCloseButton,
  SidebarDrawer,
  SidebarDrawerSurface,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuToggle,
  SidebarNav,
  SidebarNavIcon,
  SidebarNavLink,
  SidebarRoot,
  SidebarSubtitle,
  SidebarTitle,
  SidebarUserEmail,
  SignOutButton,
  WaitingCountBadge,
} from "./AdminSidebar.styles";
import type { AdminSidebarProps } from "./AdminSidebar.types";

const ADMIN_SECTIONS = Object.keys(ADMIN_TEXT.sections) as AdminSection[];

const SECTION_ICONS: Record<AdminSection, IconName> = {
  conversations: "chat",
  bookings: "calendarCheck",
  payments: "creditCard",
  dining: "dining",
  rooms: "bed",
  cleaning: "video",
  access: "users",
};

/** Liquid Glass admin navigation: floating sticky rail on desktop, floating header pill + glass drawer on mobile. */
export function AdminSidebar({ section }: AdminSidebarProps) {
  const { user, isAdmin, permissions } = useAuth();
  const canViewConversations = hasPermission({ isAdmin: isAdmin === true, permissions }, "conversations.manage");
  const visibleSections = ADMIN_SECTIONS.filter((key) =>
    hasPermission({ isAdmin: isAdmin === true, permissions }, ADMIN_SECTION_PERMISSIONS[key]),
  );
  const waitingCount = useNeedsAdminCount(canViewConversations);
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

  const staffInitial = (user?.displayName ?? user?.email ?? "A").trim()[0] ?? "A";

  return (
    <SidebarRoot>
      <MobileHeaderPill>
        <MobileBrandGroup>
          <Logo height={30} alt="" />
          <MobileSectionLabel>{ADMIN_TEXT.sections[section]}</MobileSectionLabel>
        </MobileBrandGroup>
        <MobileActionsGroup>
          {waitingCount > 0 ? (
            <WaitingCountBadge
              variant="danger"
              size="xs"
              title={CONVERSATIONS_TEXT.needsReplyCount(waitingCount)}
              aria-label={CONVERSATIONS_TEXT.needsReplyCount(waitingCount)}
            >
              {waitingCount}
            </WaitingCountBadge>
          ) : null}
          <SidebarMenuToggle
            type="button"
            aria-label={ADMIN_TEXT.menu}
            aria-expanded={open}
            aria-controls="admin-menu"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2.1} />
          </SidebarMenuToggle>
        </MobileActionsGroup>
      </MobileHeaderPill>

      {open ? <SidebarBackdrop type="button" tabIndex={-1} aria-hidden="true" onClick={closeMenu} /> : null}

      <SidebarDrawer id="admin-menu" $open={open}>
        <SidebarDrawerSurface>
          <SidebarHeader>
          <SidebarBrandBlock>
            <Logo height={34} alt="" />
            <div className="min-w-0">
              <SidebarTitle>{ADMIN_TEXT.title}</SidebarTitle>
              <SidebarSubtitle>{ADMIN_TEXT.consoleBadge}</SidebarSubtitle>
            </div>
          </SidebarBrandBlock>
          <SidebarCloseButton type="button" aria-label={ADMIN_TEXT.closeMenu} onClick={closeMenu}>
            <Icon name="close" size={18} strokeWidth={2.2} />
          </SidebarCloseButton>
        </SidebarHeader>

        <SidebarNav aria-label={ADMIN_TEXT.navLabel}>
          {visibleSections.map((key) => {
            const active = section === key;
            return (
              <SidebarNavLink
                key={key}
                href={ADMIN_PATHS[key]}
                aria-current={active ? "page" : undefined}
                $active={active}
                onClick={closeMenu}
              >
                <SidebarNavIcon $active={active} aria-hidden="true">
                  <Icon name={SECTION_ICONS[key]} size={18} strokeWidth={2} />
                </SidebarNavIcon>
                <span>{ADMIN_TEXT.sections[key]}</span>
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
          <LiveSiteLink href={ROUTES.home} onClick={closeMenu}>
            <span>{ADMIN_TEXT.viewLiveSite}</span>
            <Icon name="externalLink" size={14} strokeWidth={2.1} />
          </LiveSiteLink>

          {user?.email ? (
            <SidebarAccountCard>
              <SidebarAvatar aria-hidden="true">{staffInitial}</SidebarAvatar>
              <SidebarUserEmail title={user.email}>{user.email}</SidebarUserEmail>
            </SidebarAccountCard>
          ) : null}

          <SignOutButton type="button" onClick={handleSignOut}>
            <Icon name="logOut" size={15} strokeWidth={2.1} />
            <span>{ADMIN_TEXT.signOut}</span>
          </SignOutButton>
        </SidebarFooter>
        </SidebarDrawerSurface>
      </SidebarDrawer>
    </SidebarRoot>
  );
}
