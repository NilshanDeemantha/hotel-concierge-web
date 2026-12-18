import type { Metadata } from "next";
import { AccessManagementTab } from "@/components/admin/AccessManagementTab";
import { ADMIN_TEXT } from "@/content/admin/common";

export const metadata: Metadata = { title: ADMIN_TEXT.sections.access };

export default function Page() {
  return <AccessManagementTab />;
}
