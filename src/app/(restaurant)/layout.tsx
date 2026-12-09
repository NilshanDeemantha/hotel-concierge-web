import { RestaurantDashboard } from "@/components/restaurant/RestaurantDashboard";
import { AdminContainer } from "@/styles/elements";

/** The restaurant kitchen area (`/rst`): shares the Liquid Glass dashboard shell without the public header or chat. */
export default function RestaurantLayout({ children }: LayoutProps<"/">) {
  return (
    <AdminContainer>
      <RestaurantDashboard>{children}</RestaurantDashboard>
    </AdminContainer>
  );
}
