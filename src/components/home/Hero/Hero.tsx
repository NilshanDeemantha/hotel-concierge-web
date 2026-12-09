import { Icon } from "@/components/ui/Icon";
import { HERO_IMAGE, SECTION_IDS } from "@/constants";
import { HERO } from "@/content/home";
import { SITE } from "@/content/site";
import {
  HeroActions,
  HeroBackdropPhoto,
  HeroBadge,
  HeroBadgeRow,
  HeroChatButton,
  HeroConciergePill,
  HeroContent,
  HeroIntro,
  HeroPhotoBadge,
  HeroPhotoBadgeIcon,
  HeroRoomsLink,
  HeroScrim,
  HeroSection,
  HeroStage,
  HeroTitle,
  HighlightCard,
  HighlightIconBox,
  HighlightLabel,
  HighlightsStrip,
  HighlightValue,
} from "./Hero.styles";
import { StayInquiryBar } from "./StayInquiryBar";

export function Hero() {
  return (
    <HeroSection>
      <HeroStage>
        <HeroBackdropPhoto
          {...HERO_IMAGE}
          priority
          sizes="(min-width: 1280px) 1320px, 100vw"
          imageClassName="scale-[1.01] transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
        />
        <HeroScrim aria-hidden="true" />

        <HeroContent>
          <HeroBadgeRow>
            <HeroBadge>
              <Icon name="pin" size={14} strokeWidth={2.2} />
              {SITE.location}
            </HeroBadge>
            <HeroConciergePill>
              <Icon name="sparkles" size={14} strokeWidth={2.1} />
              {HERO.conciergePill}
            </HeroConciergePill>
          </HeroBadgeRow>

          <HeroTitle>{HERO.title}</HeroTitle>
          <HeroIntro>{HERO.intro}</HeroIntro>

          <HeroActions>
            <HeroChatButton>{HERO.chatCta}</HeroChatButton>
            <HeroRoomsLink href={`#${SECTION_IDS.rooms}`}>
              <span>{HERO.roomsCta}</span>
              <Icon name="arrowRight" size={16} strokeWidth={2.2} />
            </HeroRoomsLink>
          </HeroActions>

          <HeroPhotoBadge>
            <HeroPhotoBadgeIcon name="sparkles" size={14} strokeWidth={2} />
            <span>{HERO.photoBadge}</span>
          </HeroPhotoBadge>
        </HeroContent>
      </HeroStage>

      <StayInquiryBar />

      <HighlightsStrip aria-label="Hotel highlights">
        {HERO.highlights.map((item) => (
          <HighlightCard key={item.label}>
            <HighlightIconBox aria-hidden="true">
              <Icon name={item.icon} size={20} strokeWidth={1.9} />
            </HighlightIconBox>
            <div>
              <HighlightValue>{item.value}</HighlightValue>
              <HighlightLabel>{item.label}</HighlightLabel>
            </div>
          </HighlightCard>
        ))}
      </HighlightsStrip>
    </HeroSection>
  );
}
