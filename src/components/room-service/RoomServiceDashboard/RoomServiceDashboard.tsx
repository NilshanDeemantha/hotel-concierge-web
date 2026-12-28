"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { tw } from "@/styles/tw";

const BrandTitleBox = tw("div", "min-w-0");
const AmbientBackdropRoot = tw("div", "coastal-ambient-bg");
const OrbTeal = tw("div", "coastal-orb coastal-orb-teal");
const OrbGold = tw("div", "coastal-orb coastal-orb-gold");
const OrbLagoon = tw("div", "coastal-orb coastal-orb-lagoon");
const OrbCoral = tw("div", "coastal-orb coastal-orb-coral");

function RoomServiceAmbientBackdrop() {
  return (
    <AmbientBackdropRoot aria-hidden="true">
      <OrbTeal />
      <OrbGold />
      <OrbLagoon />
      <OrbCoral />
    </AmbientBackdropRoot>
  );
}

/** Liquid Glass shell for the `/rms` Room Service & Minibar portal (restricted strictly to roomService role or room_service.charges permission). */
export function RoomServiceDashboard({ children }: { children: ReactNode }) {
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const router = useRouter();
  const onCleaning = usePathname().startsWith(ROUTES.roomServiceCleaning);
  const sectionTitle = onCleaning ? ROOM_SERVICE_TEXT.cleaningTitle : ROOM_SERVICE_TEXT.sectionTitle;
  const [open, setOpen] = useState(false);

  const closeMenu = useCallback(() => setOpen(false), []);
  useEscapeKey(open, closeMenu);

  const authorized = isRoomService === true || permissions.includes("room_service.charges");
  const resolved = isAdmin !== undefined && isRestaurant !== undefined && isRoomService !== undefined;

  useEffect(() => {
    if (resolved && !authorized && !user) router.replace(ROUTES.login);
    else if (resolved && !authorized && isAdmin === true) router.replace(ROUTES.admin);
    else if (resolved && !authorized && isRestaurant === true) router.replace(ROUTES.restaurant);
  }, [resolved, authorized, isAdmin, isRestaurant, user, router]);

  function handleSignOut() {
    signOutUser().then(
      () => router.replace(ROUTES.login),
      () => toast.error(ADMIN_TEXT.signOutFailed),
    );
  }

  if (!authorized) {
    const denied = resolved && isAdmin === false && isRestaurant === false && Boolean(user);
    return (
      <>
        <RoomServiceAmbientBackdrop />
        <AdminAccessFallback>
          <AdminStatePanel
            icon={denied ? "shield" : "sparkles"}
            role={denied ? "alert" : "status"}
            message={denied ? ROOM_SERVICE_TEXT.permissionDenied : ADMIN_TEXT.checking}
            action={
              denied ? (
                <Link href={ROUTES.home} className={getButtonClassName({ variant: "outline", size: "sm" })}>
                  {ADMIN_TEXT.viewLiveSite}
                </Link>
              ) : isAdmin === true ? (
                <Link href={ROUTES.admin} className={getButtonClassName({ variant: "primary", size: "sm" })}>
                  {ROOM_SERVICE_TEXT.adminConsole}
                </Link>
              ) : isRestaurant === true ? (
                <Link href={ROUTES.restaurant} className={getButtonClassName({ variant: "primary", size: "sm" })}>
                  {RESTAURANT_TEXT.openRestaurantPortal}
                </Link>
              ) : undefined
            }
          />
        </AdminAccessFallback>
      </>
    );
  }

  const staffInitial = (user?.displayName ?? user?.email ?? "S").trim()[0] ?? "S";

  return (
    <>
      <RoomServiceAmbientBackdrop />
      <AdminShell>
        <SidebarRoot>
          <MobileHeaderPill>
            <MobileBrandGroup>
              <Logo height={30} alt="" />
              <MobileSectionLabel>{sectionTitle}</MobileSectionLabel>
            </MobileBrandGroup>
            <MobileActionsGroup>
              <SidebarMenuToggle
                type="button"
                aria-label={ADMIN_TEXT.menu}
                aria-expanded={open}
                aria-controls="room-service-menu"
                onClick={() => setOpen((isOpen) => !isOpen)}
              >
                <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2.1} />
              </SidebarMenuToggle>
            </MobileActionsGroup>
          </MobileHeaderPill>

          {open ? <SidebarBackdrop type="button" tabIndex={-1} aria-hidden="true" onClick={closeMenu} /> : null}

          <SidebarDrawer id="room-service-menu" $open={open}>
            <SidebarDrawerSurface>
              <SidebarHeader>
                <SidebarBrandBlock>
                  <Logo height={34} alt="" />
                  <BrandTitleBox>
                    <SidebarTitle>{ADMIN_TEXT.title}</SidebarTitle>
                    <SidebarSubtitle>{ROOM_SERVICE_TEXT.consoleBadge}</SidebarSubtitle>
                  </BrandTitleBox>
                </SidebarBrandBlock>
                <SidebarCloseButton type="button" aria-label={ADMIN_TEXT.closeMenu} onClick={closeMenu}>
                  <Icon name="close" size={18} strokeWidth={2.2} />
                </SidebarCloseButton>
              </SidebarHeader>

              <SidebarNav aria-label={ROOM_SERVICE_TEXT.navLabel}>
                <SidebarNavLink
                  href={ROUTES.roomService}
                  aria-current={onCleaning ? undefined : "page"}
                  $active={!onCleaning}
                  onClick={closeMenu}
                >
                  <SidebarNavIcon $active={!onCleaning} aria-hidden="true">
                    <Icon name="bell" size={18} strokeWidth={2} />
                  </SidebarNavIcon>
                  <span>{ROOM_SERVICE_TEXT.sectionTitle}</span>
                </SidebarNavLink>

                <SidebarNavLink
                  href={ROUTES.roomServiceCleaning}
                  aria-current={onCleaning ? "page" : undefined}
                  $active={onCleaning}
                  onClick={closeMenu}
                >
                  <SidebarNavIcon $active={onCleaning} aria-hidden="true">
                    <Icon name="video" size={18} strokeWidth={2} />
                  </SidebarNavIcon>
                  <span>{ROOM_SERVICE_TEXT.cleaningTitle}</span>
                </SidebarNavLink>

                {isAdmin === true ? (
                  <SidebarNavLink href={ROUTES.admin} $active={false} onClick={closeMenu}>
                    <SidebarNavIcon $active={false} aria-hidden="true">
                      <Icon name="shield" size={18} strokeWidth={2} />
                    </SidebarNavIcon>
                    <span>{ROOM_SERVICE_TEXT.adminConsole}</span>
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
                {ADMIN_TEXT.title} · {ROOM_SERVICE_TEXT.consoleBadge}
              </AdminHeaderEyebrow>
              <AdminHeaderTitle>{sectionTitle}</AdminHeaderTitle>
              <AdminHeaderSubtitle>
                {onCleaning ? ROOM_SERVICE_TEXT.cleaningDescription : ROOM_SERVICE_TEXT.sectionDescription}
              </AdminHeaderSubtitle>
            </AdminHeaderMeta>
          </AdminHeaderCard>
          {children}
        </AdminMain>
      </AdminShell>
    </>
  );
}
