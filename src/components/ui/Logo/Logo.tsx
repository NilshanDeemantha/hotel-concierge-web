import Image from "next/image";
import type { LogoProps } from "./Logo.types";

/** Width divided by height of public/logo.svg: the logo is wider than it is tall. */
const LOGO_ASPECT = 1.728;

/** The hotel logo (public/logo.svg). Pass an empty `alt` when the name is written next to it. */
export function Logo({ height, alt, className }: LogoProps) {
  return <Image src="/logo.svg" alt={alt} width={Math.round(height * LOGO_ASPECT)} height={height} className={className} />;
}
