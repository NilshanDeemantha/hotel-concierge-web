import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminContainer } from "@/styles/elements";

/** The admin area: its own shell (sidebar, access check), without the public header or the chat. */
export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <AdminContainer>
      <AdminDashboard>{children}</AdminDashboard>
    </AdminContainer>
  );
}
