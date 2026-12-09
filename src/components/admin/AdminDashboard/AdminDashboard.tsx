"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_HEADER_SLOT_ID } from "@/constants/domain";
import { ADMIN_PATHS, ROUTES } from "@/constants/routes";
import { ADMIN_TEXT } from "@/content/admin/common";
import { useAuth } from "@/providers/AuthProvider";
import { PageTitle } from "@/styles/elements";
import type { AdminSection } from "@/types/admin";
import { AdminAccessFallback, AdminHeaderBar, AdminMain, AdminShell } from "./AdminDashboard.styles";

const sectionOf = (pathname: string): AdminSection =>
  (Object.keys(ADMIN_PATHS) as AdminSection[]).find((key) => pathname.startsWith(ADMIN_PATHS[key])) ??
  "conversations";

/** Persistent admin shell: verifies admin claim, renders sidebar navigation, and hosts section content. */
export function AdminDashboard({ children }: { children: ReactNode }) {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const section = sectionOf(usePathname());

  // Cosmetic redirect only: Firestore rules and backend endpoints enforce the admin claim server-side.
  useEffect(() => {
    if (isAdmin === false && !user) router.replace(ROUTES.login);
  }, [isAdmin, user, router]);

  // Mount section queries only after admin claim is confirmed.
  if (!isAdmin) {
    return (
      <AdminAccessFallback>
        <StatusNotice>{isAdmin === false && user ? ADMIN_TEXT.permissionDenied : ADMIN_TEXT.checking}</StatusNotice>
      </AdminAccessFallback>
    );
  }

  return (
    <AdminShell>
      <AdminSidebar section={section} />
      <AdminMain>
        <AdminHeaderBar>
          <PageTitle>{ADMIN_TEXT.sections[section]}</PageTitle>
          <div id={ADMIN_HEADER_SLOT_ID} />
        </AdminHeaderBar>
        {children}
      </AdminMain>
    </AdminShell>
  );
}
