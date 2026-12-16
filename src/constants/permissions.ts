import { ADMIN_PATHS, ROUTES } from "@/constants/routes";
import type { AdminSection } from "@/types/admin";
import type { Permission, StaffClaims, StaffRole } from "@/types/auth";

export const STAFF_ROLES: {
  id: StaffRole;
  label: string;
  description: string;
  defaultPermissions: Permission[];
}[] = [
  {
    id: "admin",
    label: "Admin",
    description: "Full front-desk, rooms, payments, dining, and access management.",
    defaultPermissions: [
      "conversations.manage",
      "bookings.manage",
      "payments.view",
      "dining.manage",
      "rooms.manage",
      "room_service.charges",
      "access.manage",
    ],
  },
  {
    id: "restaurant",
    label: "Restaurant Kitchen",
    description: "Dedicated /rst kitchen portal for meal prep and serving status.",
    defaultPermissions: ["dining.manage"],
  },
  {
    id: "roomService",
    label: "Room Service",
    description: "Dedicated /rms portal for minibar, laundry, and room charges.",
    defaultPermissions: ["room_service.charges"],
  },
];

export const GRANULAR_PERMISSIONS: {
  id: Permission;
  label: string;
  description: string;
}[] = [
  {
    id: "conversations.manage",
    label: "Conversations",
    description: "Read guest chats, reply as staff, hand back to Xenia, archive.",
  },
  {
    id: "bookings.manage",
    label: "Bookings & Check-In/Out",
    description: "View stays, check guests in/out, and settle folios.",
  },
  {
    id: "payments.view",
    label: "Payments",
    description: "Review Stripe & front-desk payment records.",
  },
  {
    id: "dining.manage",
    label: "Dining Orders",
    description: "View kitchen queue and advance meal prep/served status.",
  },
  {
    id: "rooms.manage",
    label: "Rooms & Availability",
    description: "Create/edit room types, rates, and calendar availability.",
  },
  {
    id: "room_service.charges",
    label: "Room Service Charges (/rms)",
    description: "Log minibar, laundry, and extra room charges on in-house stays.",
  },
  {
    id: "access.manage",
    label: "User Access & Invites",
    description: "Invite staff by email and assign roles or permissions.",
  },
];

export const PERMISSION_SET = new Set<Permission>(GRANULAR_PERMISSIONS.map((p) => p.id));

export const ADMIN_SECTION_PERMISSIONS: Record<AdminSection, Permission> = {
  conversations: "conversations.manage",
  bookings: "bookings.manage",
  payments: "payments.view",
  dining: "dining.manage",
  rooms: "rooms.manage",
  access: "access.manage",
};

const ADMIN_SECTION_ORDER: AdminSection[] = [
  "conversations",
  "bookings",
  "payments",
  "dining",
  "rooms",
  "access",
];

/** True when the signed-in account holds any admin section permission (other than standalone /rst or /rms). */
export function hasAdminPortalAccess(claims: Pick<StaffClaims, "isAdmin" | "permissions">): boolean {
  if (claims.isAdmin) return true;
  return ADMIN_SECTION_ORDER.some((section) => claims.permissions.includes(ADMIN_SECTION_PERMISSIONS[section]));
}

/** Checks whether the account holds a specific granular permission (admins implicitly hold all). */
export function hasPermission(claims: Pick<StaffClaims, "isAdmin" | "permissions">, permission: Permission): boolean {
  return claims.isAdmin || claims.permissions.includes(permission);
}

/** First `/adm/*` route this user is allowed to open, or null if none. */
export function firstPermittedAdminPath(claims: Pick<StaffClaims, "isAdmin" | "permissions">): string | null {
  if (claims.isAdmin) return ROUTES.admin;
  const match = ADMIN_SECTION_ORDER.find((section) =>
    claims.permissions.includes(ADMIN_SECTION_PERMISSIONS[section]),
  );
  return match ? ADMIN_PATHS[match] : null;
}

/** Best landing route after login/signup based on roles and separate granular permissions. */
export function defaultStaffLandingRoute(claims: StaffClaims): string | null {
  if (claims.isAdmin) return ROUTES.admin;
  if (claims.isRoomService) return ROUTES.roomService;
  if (claims.isRestaurant) return ROUTES.restaurant;
  const adminPath = firstPermittedAdminPath(claims);
  if (adminPath) return adminPath;
  if (claims.permissions.includes("room_service.charges")) return ROUTES.roomService;
  if (claims.permissions.includes("dining.manage")) return ROUTES.restaurant;
  return null;
}
