import type { ReactNode } from "react";

export type ChatCtaProps = {
  className?: string;
  /** Optional prompt pre-filled into Xenia's chat composer when clicked (preserved across login redirect). */
  prompt?: string;
  /** Hides the leading chat icon when used inside compact inline text CTAs. */
  hideIcon?: boolean;
  /** Optional callback invoked right before opening chat or navigating to login (e.g. close a modal). */
  onActivate?: () => void;
  children: ReactNode;
};
