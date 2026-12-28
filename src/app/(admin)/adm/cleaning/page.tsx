import type { Metadata } from "next";
import { CleaningTab } from "@/components/admin/CleaningTab";
import { ADMIN_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ADMIN_TEXT.sections.cleaning };

export default function Page() {
  return <CleaningTab />;
}
