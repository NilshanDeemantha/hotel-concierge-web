import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";

// /adm is the admin area; its pages live under /adm/conversation, /adm/bookings, /adm/payments, /adm/dining, /adm/rooms.
export default function Page() {
  redirect(ROUTES.admin);
}
