import { Logo } from "@/components/ui/Logo";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/content/site";
import { AccountNav } from "./AccountNav";
import { MainNav } from "./MainNav";
import { BrandLink, HeaderBar } from "./SiteHeader.styles";

export function SiteHeader() {
  return (
    <HeaderBar>
      <BrandLink href={ROUTES.home}>
        <Logo height={46} alt="" />
        {SITE.name}
      </BrandLink>
      <MainNav />
      <AccountNav />
    </HeaderBar>
  );
}
