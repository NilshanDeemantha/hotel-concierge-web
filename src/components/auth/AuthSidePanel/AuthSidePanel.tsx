import { HERO_IMAGE } from "@/constants/domain";
import { AUTH_TEXT } from "@/content/auth";
import { SITE } from "@/content/site";
import { SidePanelCaption, SidePanelEyebrow, SidePanelPhoto, SidePanelTitle } from "./AuthSidePanel.styles";

/** Editorial hotel photo displayed beside the auth form on wide screens. */
export function AuthSidePanel() {
  return (
    <SidePanelPhoto {...HERO_IMAGE} priority sizes="50vw">
      <SidePanelCaption>
        <SidePanelEyebrow>{SITE.location}</SidePanelEyebrow>
        <SidePanelTitle>{AUTH_TEXT.sideTitle}</SidePanelTitle>
      </SidePanelCaption>
    </SidePanelPhoto>
  );
}
