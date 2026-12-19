"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { toast } from "react-toastify";
import {
  AdminAccessFallback,
  AdminHeaderCard,
  AdminHeaderEyebrow,
  AdminHeaderMeta,
  AdminHeaderSubtitle,
  AdminHeaderTitle,
  AdminMain,
  AdminShell,
} from "@/components/admin/AdminDashboard/AdminDashboard.styles";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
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
} from "@/components/admin/AdminSidebar/AdminSidebar.styles";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { ROUTES } from "@/constants/routes";
import { ADMIN_TEXT, RESTAURANT_TEXT, ROOM_SERVICE_TEXT } from "@/content/admin/common";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useAuth } from "@/providers/AuthProvider";
import { signOutUser } from "@/services/auth.service";
import { getButtonClassName } from "@/styles/primitives";

function RestaurantAmbientBackdrop() {
  return (
    <div className="coastal-ambient-bg" aria-hidden="true">
      <div className="coastal-orb coastal-orb-teal" />
      <div className="coastal-orb coastal-orb-gold" />
      <div className="coastal-orb coastal-orb-lagoon" />
      <div className="coastal-orb coastal-orb-coral" />
    </div>
  );
}

/** Liquid Glass shell for the `/rst` restaurant kitchen console (accessible to restaurant staff and admins). */
export function RestaurantDashboard({ children }: { children: ReactNode }) {
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const closeMenu = useCallback(() => setOpen(false), []);
  useEscapeKey(open, closeMenu);

  const authorized = isAdmin === true || isRestaurant === true || permissions.includes("dining.manage");
  const resolved = isAdmin !== undefined && isRestaurant !== undefined && isRoomService !== undefined;

  useEffect(() => {
    if (resolved && !authorized && !user) router.replace(ROUTES.login);
    else if (resolved && !authorized && isRoomService === true) router.replace(ROUTES.roomService);
  }, [resolved, authorized, isRoomService, user, router]);

  function handleSignOut() {
    signOutUser().then(
      () => router.replace(ROUTES.login),
      () => toast.error(ADMIN_TEXT.signOutFailed),
    );
  }

  if (!authorized) {
    const denied = resolved && isRoomService === false && Boolean(user);
    return (
      <>
        <RestaurantAmbientBackdrop />
        <AdminAccessFallback>
          <AdminStatePanel
            icon={denied ? "shield" : "sparkles"}
            role={denied ? "alert" : "status"}
            message={denied ? RESTAURANT_TEXT.permissionDenied : ADMIN_TEXT.checking}
            action={
              denied ? (
                <Link href={ROUTES.home} className={getButtonClassName({ variant: "outline", size: "sm" })}>
                  {ADMIN_TEXT.viewLiveSite}
                </Link>
              ) : isRoomService === true ? (
                <Link href={ROUTES.roomService} className={getButtonClassName({ variant: "primary", size: "sm" })}>
                  {ROOM_SERVICE_TEXT.openRoomServicePortal}
                </Link>
              ) : undefined
            }
          />
        </AdminAccessFallback>
      </>
    );
  }

  const staffInitial = (user?.displayName ?? user?.email ?? "R").trim()[0] ?? "R";

  return (
    <>
      <RestaurantAmbientBackdrop />
      <AdminShell>
        <SidebarRoot>
          <MobileHeaderPill>
            <MobileBrandGroup>
              <Logo height={30} alt="" />
              <MobileSectionLabel>{RESTAURANT_TEXT.sectionTitle}</MobileSectionLabel>
            </MobileBrandGroup>
            <MobileActionsGroup>
              <SidebarMenuToggle
                type="button"
                aria-label={ADMIN_TEXT.menu}
                aria-expanded={open}
                aria-controls="restaurant-menu"
                onClick={() => setOpen((isOpen) => !isOpen)}
              >
                <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2.1} />
              </SidebarMenuToggle>
            </MobileActionsGroup>
          </MobileHeaderPill>

          {open ? <SidebarBackdrop type="button" tabIndex={-1} aria-hidden="true" onClick={closeMenu} /> : null}

          <SidebarDrawer id="restaurant-menu" $open={open}>
            <SidebarDrawerSurface>
              <SidebarHeader>
                <SidebarBrandBlock>
                  <Logo height={34} alt="" />
                  <div className="min-w-0">
                    <SidebarTitle>{ADMIN_TEXT.title}</SidebarTitle>
                    <SidebarSubtitle>{RESTAURANT_TEXT.consoleBadge}</SidebarSubtitle>
                  </div>
                </SidebarBrandBlock>
                <SidebarCloseButton type="button" aria-label={ADMIN_TEXT.closeMenu} onClick={closeMenu}>
                  <Icon name="close" size={18} strokeWidth={2.2} />
                </SidebarCloseButton>
              </SidebarHeader>

              <SidebarNav aria-label={RESTAURANT_TEXT.navLabel}>
                <SidebarNavLink href={ROUTES.restaurant} aria-current="page" $active onClick={closeMenu}>
                  <SidebarNavIcon $active aria-hidden="true">
                    <Icon name="dining" size={18} strokeWidth={2} />
                  </SidebarNavIcon>
                  <span>{RESTAURANT_TEXT.sectionTitle}</span>
                </SidebarNavLink>

                {isAdmin === true ? (
                  <SidebarNavLink href={ROUTES.admin} $active={false} onClick={closeMenu}>
                    <SidebarNavIcon $active={false} aria-hidden="true">
                      <Icon name="shield" size={18} strokeWidth={2} />
                    </SidebarNavIcon>
                    <span>{RESTAURANT_TEXT.adminConsole}</span>
                  </SidebarNavLink>
                ) : null}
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

        <AdminMain>
          <AdminHeaderCard>
            <AdminHeaderMeta>
              <AdminHeaderEyebrow>
                {ADMIN_TEXT.title} · {RESTAURANT_TEXT.consoleBadge}
              </AdminHeaderEyebrow>
              <AdminHeaderTitle>{RESTAURANT_TEXT.sectionTitle}</AdminHeaderTitle>
              <AdminHeaderSubtitle>{RESTAURANT_TEXT.sectionDescription}</AdminHeaderSubtitle>
            </AdminHeaderMeta>
          </AdminHeaderCard>
          {children}
        </AdminMain>
      </AdminShell>
    </>
  );
}
