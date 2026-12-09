import type { Metadata } from "next";
import { PaymentsTab } from "@/components/admin/PaymentsTab";
import { ADMIN_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: ADMIN_TEXT.sections.payments };

export default function Page() {
  return <PaymentsTab />;
}
