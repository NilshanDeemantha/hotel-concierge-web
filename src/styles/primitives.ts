import { cn } from "@/utils/cn";

/** Shared typography recipes. */
export const typography = {
  eyebrow: "text-[13px] font-bold tracking-widest uppercase",
  pageTitle: "font-serif text-[40px] leading-[1.1] font-medium",
  sectionTitle: "mt-1.5 font-serif text-3xl leading-tight font-medium @xl:text-4xl",
  cardTitle: "font-serif text-2xl font-medium",
} as const;

/** Shared form field recipes used by TextField, SelectField, TextareaField, and PasswordField. */
export const fieldStyles = {
  label: "flex flex-col gap-1.5 text-sm font-semibold",
  input:
    "h-12 w-full rounded-xl border border-line bg-bg px-3.5 text-base font-normal text-ink placeholder:text-muted",
  textarea:
    "h-24 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-base font-normal text-ink placeholder:text-muted",
  hint: "text-[13px] font-normal text-muted",
} as const;

/** Shared surface / card recipes. */
export const surfaceStyles = {
  base: "border border-line bg-surface",
  card: "rounded-2xl border border-line bg-surface p-4",
  panel: "rounded-2xl border border-line bg-surface p-5",
  compactCard: "rounded-xl border border-line bg-surface p-3",
  elevated:
    "rounded-[20px] border border-line bg-surface p-7 shadow-[0_10px_30px_rgba(30,42,40,0.06)]",
  featureCard: "rounded-[20px] border border-line bg-surface p-6",
  darkCard: "rounded-[20px] bg-brand-deep p-6",
  glass: "liquid-glass liquid-glass-border rounded-[24px] p-6",
  darkGlass: "liquid-glass-dark rounded-[22px] p-6",
} as const;

export type ButtonVariant = "primary" | "outline" | "light" | "dangerOutline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white shadow-[0_6px_18px_rgba(15,92,85,0.2)] hover:bg-brand-deep hover:shadow-[0_10px_24px_rgba(15,92,85,0.28)]",
  outline: "border border-brand text-brand hover:bg-brand-soft",
  light: "bg-white text-brand shadow-sm hover:bg-brand-soft",
  dangerOutline: "border border-danger-outline bg-white text-danger-dark hover:bg-danger-soft/40 disabled:opacity-50",
  ghost: "text-muted hover:text-ink",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-6 text-base",
};

/** Generates consistent button Tailwind classes for `<button>`, `<Link>`, `<a>`, or `<label>` triggers. */
export function getButtonClassName({
  variant = "primary",
  size = "lg",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return cn(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], fullWidth && "w-full", className);
}

export type BadgeVariant = "brand" | "ok" | "neutral" | "muted" | "danger" | "outline" | "accent";
export type BadgeSize = "xs" | "sm" | "md";

const BADGE_BASE = "inline-flex items-center justify-center rounded-full font-semibold";

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  brand: "bg-brand-soft text-brand",
  ok: "bg-ok/14 text-ok",
  neutral: "bg-line text-ink",
  muted: "bg-line text-muted",
  danger: "bg-danger-solid text-white",
  outline: "border border-line bg-bg text-ink font-medium",
  accent: "bg-accent/10 text-accent",
};

const BADGE_SIZES: Record<BadgeSize, string> = {
  xs: "px-2 py-0.5 text-xs",
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export function getBadgeClassName({
  variant = "brand",
  size = "md",
  className,
}: {
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
} = {}): string {
  return cn(BADGE_BASE, BADGE_VARIANTS[variant], BADGE_SIZES[size], className);
}

/** Shared section spacing for landing page sections. */
export const sectionSpacingClass = "mt-24 scroll-mt-24 @xl:mt-28";
