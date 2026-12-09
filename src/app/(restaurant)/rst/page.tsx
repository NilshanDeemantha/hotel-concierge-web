import type { Metadata } from "next";
import { DiningTab } from "@/components/admin/DiningTab";
import { RESTAURANT_TEXT } from "@/content/admin";

export const metadata: Metadata = { title: RESTAURANT_TEXT.pageTitle };

export default function Page() {
  return <DiningTab />;
}
