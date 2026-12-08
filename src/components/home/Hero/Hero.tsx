import { Icon } from "@/components/ui/Icon";
import { HERO_IMAGE, SECTION_IDS } from "@/constants";
import { HERO } from "@/content/home";
import { SITE } from "@/content/site";
import {
  HeroActions,
  HeroBadge,
  HeroChatButton,
  HeroIntro,
  HeroPhoto,
  HeroRoomsLink,
  HeroSection,
  HeroTitle,
} from "./Hero.styles";

export function Hero() {
  return (
    <HeroSection>
      <div>
        <HeroBadge>
          <Icon name="pin" size={14} strokeWidth={2.2} />
          {SITE.location}
        </HeroBadge>
        <HeroTitle>{HERO.title}</HeroTitle>
        <HeroIntro>{HERO.intro}</HeroIntro>
        <HeroActions>
          <HeroChatButton>{HERO.chatCta}</HeroChatButton>
          <HeroRoomsLink href={`#${SECTION_IDS.rooms}`}>{HERO.roomsCta}</HeroRoomsLink>
        </HeroActions>
      </div>
      <HeroPhoto {...HERO_IMAGE} priority sizes="(min-width: 1024px) 50vw, 100vw" />
    </HeroSection>
  );
}
