import { Logo } from "@/components/ui/Logo";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/content/site";
import { AccountNav } from "./AccountNav";
import { MainNav } from "./MainNav";
import { MobileNav } from "./MobileNav";
import { BrandLink, BrandName, HeaderBar, HeaderInner, HeaderRightGroup } from "./SiteHeader.styles";

export function SiteHeader() {
  return (
    <HeaderBar>
      <HeaderInner>
        <BrandLink href={ROUTES.home}>
          <Logo height={40} alt="" />
          <BrandName>{SITE.name}</BrandName>
        </BrandLink>
        <MainNav />
        <HeaderRightGroup>
          <AccountNav />
          <MobileNav />
        </HeaderRightGroup>
      </HeaderInner>
    </HeaderBar>
  );
}
