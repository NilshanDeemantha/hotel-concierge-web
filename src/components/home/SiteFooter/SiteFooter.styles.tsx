import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { tw } from "@/styles/tw";

export const FooterBar = tw(
  "footer",
  "liquid-glass liquid-glass-sheen liquid-glass-border mt-24 mb-8 grid grid-cols-1 gap-8 rounded-[30px] px-6 py-9 @xl:grid-cols-2 @xl:px-10 @4xl:grid-cols-[1.2fr_0.8fr_1fr_1.2fr]",
);
export const FooterLogo = tw(Logo, "mb-3");
export const FooterBrand = tw("p", "font-serif text-xl font-semibold text-brand");
export const FooterMuted = tw("p", "mt-1 text-sm text-muted");
export const FooterColumn = tw("div", "text-sm text-muted");
export const FooterColumnTitle = tw("p", "text-xs font-bold tracking-widest text-ink uppercase");
export const FooterNavList = tw("ul", "mt-2.5 space-y-2");
export const FooterNavLink = tw(Link, "text-sm text-muted transition-colors hover:text-brand");
export const FooterContactLine = tw("p", "mt-2");
export const FooterLink = tw("a", "text-brand underline-offset-4 hover:underline");
export const FooterDisclaimer = tw("p", "max-w-[40ch] text-sm leading-relaxed text-muted @4xl:justify-self-end");
