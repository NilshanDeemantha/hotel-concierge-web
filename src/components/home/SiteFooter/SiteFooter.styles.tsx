import { Logo } from "@/components/ui/Logo";
import { tw } from "@/styles/tw";

export const FooterBar = tw("footer", "mt-18 grid gap-8 border-t border-line pt-7 pb-10 @3xl:grid-cols-3");
export const FooterLogo = tw(Logo, "mb-3");
export const FooterBrand = tw("p", "font-serif text-xl font-semibold text-brand");
export const FooterMuted = tw("p", "mt-1 text-sm text-muted");
export const FooterContactColumn = tw("div", "text-sm text-muted");
export const FooterContactTitle = tw("p", "font-semibold text-ink");
export const FooterContactLine = tw("p", "mt-1");
export const FooterLink = tw("a", "hover:underline");
export const FooterDisclaimer = tw("p", "max-w-[44ch] text-sm text-muted @3xl:justify-self-end");
