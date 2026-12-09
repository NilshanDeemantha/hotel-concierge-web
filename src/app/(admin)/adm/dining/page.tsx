import type { Metadata } from "next";
import { DiningTab } from "@/components/admin/DiningTab";
import { ADMIN_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ADMIN_TEXT.sections.dining };

export default function Page() {
  return <DiningTab />;
}
