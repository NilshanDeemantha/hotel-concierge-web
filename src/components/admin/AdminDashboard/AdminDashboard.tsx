"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { ADMIN_HEADER_SLOT_ID } from "@/constants/domain";
import { ADMIN_SECTION_PERMISSIONS, firstPermittedAdminPath, hasAdminPortalAccess, hasPermission } from "@/constants/permissions";
import { ADMIN_PATHS, ROUTES } from "@/constants/routes";
import { ADMIN_TEXT, RESTAURANT_TEXT, ROOM_SERVICE_TEXT } from "@/content/admin/common";
import { useAuth } from "@/providers/AuthProvider";
import { getButtonClassName } from "@/styles/primitives";
import type { AdminSection } from "@/types/admin";
import {
  AdminAccessFallback,
  AdminHeaderCard,
  AdminHeaderEyebrow,
  AdminHeaderMeta,
  AdminHeaderSlot,
  AdminHeaderSubtitle,
  AdminHeaderTitle,
  AdminMain,
  AdminShell,
} from "./AdminDashboard.styles";

const sectionOf = (pathname: string): AdminSection =>
  (Object.keys(ADMIN_PATHS) as AdminSection[]).find((key) => pathname.startsWith(ADMIN_PATHS[key])) ??
  "conversations";

function AdminAmbientBackdrop() {
  return (
    <div className="coastal-ambient-bg" aria-hidden="true">
      <div className="coastal-orb coastal-orb-teal" />
      <div className="coastal-orb coastal-orb-gold" />
      <div className="coastal-orb coastal-orb-lagoon" />
      <div className="coastal-orb coastal-orb-coral" />
    </div>
  );
}

/** Persistent Liquid Glass admin shell: verifies admin claim or granular section permissions, renders navigation rail, and hosts section content. */
export function AdminDashboard({ children }: { children: ReactNode }) {
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const router = useRouter();
  const section = sectionOf(usePathname());

  const adminAccess = hasAdminPortalAccess({ isAdmin: isAdmin === true, permissions });
  const sectionAllowed = hasPermission({ isAdmin: isAdmin === true, permissions }, ADMIN_SECTION_PERMISSIONS[section]);
  const fallbackAdminPath = firstPermittedAdminPath({ isAdmin: isAdmin === true, permissions });

  // Cosmetic redirect only: Firestore rules and backend endpoints enforce roles & permissions server-side.
  useEffect(() => {
    if (isAdmin === false && !user) router.replace(ROUTES.login);
    else if (adminAccess && !sectionAllowed && fallbackAdminPath) router.replace(fallbackAdminPath);
    else if (isAdmin === false && !adminAccess && isRestaurant === true) router.replace(ROUTES.restaurant);
    else if (isAdmin === false && !adminAccess && isRoomService === true) router.replace(ROUTES.roomService);
  }, [isAdmin, adminAccess, sectionAllowed, fallbackAdminPath, isRestaurant, isRoomService, user, router]);

  // Mount section queries only after role or section permission is confirmed.
  if (!adminAccess || !sectionAllowed) {
    const denied =
      isAdmin === false &&
      !adminAccess &&
      isRestaurant === false &&
      isRoomService === false &&
      Boolean(user);
    return (
      <>
        <AdminAmbientBackdrop />
        <AdminAccessFallback>
          <AdminStatePanel
            icon={denied ? "shield" : "sparkles"}
            role={denied ? "alert" : "status"}
            message={denied ? ADMIN_TEXT.permissionDenied : ADMIN_TEXT.checking}
            action={
              denied ? (
                <Link href={ROUTES.home} className={getButtonClassName({ variant: "outline", size: "sm" })}>
                  {ADMIN_TEXT.viewLiveSite}
                </Link>
              ) : isRestaurant === true ? (
                <Link href={ROUTES.restaurant} className={getButtonClassName({ variant: "primary", size: "sm" })}>
                  {RESTAURANT_TEXT.openRestaurantPortal}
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

  return (
    <>
      <AdminAmbientBackdrop />
      <AdminShell>
        <AdminSidebar section={section} />
        <AdminMain>
          <AdminHeaderCard>
            <AdminHeaderMeta>
              <AdminHeaderEyebrow>
                {ADMIN_TEXT.title} · {ADMIN_TEXT.consoleBadge}
              </AdminHeaderEyebrow>
              <AdminHeaderTitle>{ADMIN_TEXT.sections[section]}</AdminHeaderTitle>
              <AdminHeaderSubtitle>{ADMIN_TEXT.sectionDescriptions[section]}</AdminHeaderSubtitle>
            </AdminHeaderMeta>
            <AdminHeaderSlot id={ADMIN_HEADER_SLOT_ID} />
          </AdminHeaderCard>
          {children}
        </AdminMain>
      </AdminShell>
    </>
  );
}
