"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { hasAdminPortalAccess } from "@/constants/permissions";
import { ROUTES } from "@/constants/routes";
import { HEADER_TEXT } from "@/content/site";
import { useAuth } from "@/providers/AuthProvider";
import { signOutUser } from "@/services/auth.service";
import {
  AccountNavBar,
  AccountUserLabel,
  AdminLabelFull,
  AdminLabelShort,
  AdminPanelLink,
  LoginLinkButton,
} from "./SiteHeader.styles";

export function AccountNav() {
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const showAdmin = hasAdminPortalAccess({ isAdmin: isAdmin === true, permissions });
  const showRestaurant = !showAdmin && (isRestaurant === true || permissions.includes("dining.manage"));
  const showRoomService =
    !showAdmin && !showRestaurant && (isRoomService === true || permissions.includes("room_service.charges"));
  const hasPortal = showAdmin || showRestaurant || showRoomService;

  return (
    // Empty while checking so "Log in" never flashes for a signed-in visitor.
    <AccountNavBar aria-label={HEADER_TEXT.accountNavLabel}>
      {user === null ? <LoginLinkButton href={ROUTES.login}>{HEADER_TEXT.login}</LoginLinkButton> : null}
      {user ? (
        <>
          {showAdmin ? (
            <AdminPanelLink href={ROUTES.admin} aria-label={HEADER_TEXT.backToAdmin}>
              <Icon name="shield" size={15} strokeWidth={2.2} className="@max-sm:hidden" />
              <AdminLabelFull>{HEADER_TEXT.adminPanel}</AdminLabelFull>
              <AdminLabelShort>{HEADER_TEXT.adminShort}</AdminLabelShort>
            </AdminPanelLink>
          ) : showRestaurant ? (
            <AdminPanelLink href={ROUTES.restaurant} aria-label={HEADER_TEXT.backToRestaurant}>
              <Icon name="dining" size={15} strokeWidth={2.2} className="@max-sm:hidden" />
              <AdminLabelFull>{HEADER_TEXT.restaurantPanel}</AdminLabelFull>
              <AdminLabelShort>{HEADER_TEXT.restaurantShort}</AdminLabelShort>
            </AdminPanelLink>
          ) : showRoomService ? (
            <AdminPanelLink href={ROUTES.roomService} aria-label={HEADER_TEXT.backToRoomService}>
              <Icon name="bell" size={15} strokeWidth={2.2} className="@max-sm:hidden" />
              <AdminLabelFull>{HEADER_TEXT.roomServicePanel}</AdminLabelFull>
              <AdminLabelShort>{HEADER_TEXT.roomServiceShort}</AdminLabelShort>
            </AdminPanelLink>
          ) : null}
          <AccountUserLabel>{user.displayName ?? user.email}</AccountUserLabel>
          <Button
            variant="outline"
            size="sm"
            className={hasPortal ? "whitespace-nowrap @max-lg:hidden" : "whitespace-nowrap"}
            onClick={() => void signOutUser()}
          >
            {HEADER_TEXT.signOut}
          </Button>
        </>
      ) : null}
    </AccountNavBar>
  );
}
