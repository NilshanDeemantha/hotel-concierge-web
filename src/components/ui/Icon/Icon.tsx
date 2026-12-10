import { ICON_PATHS } from "@/constants/icons";
import type { IconProps } from "./Icon.types";

/** A 24x24 stroke icon. Pass a registered `name` from ICON_PATHS or custom SVG children. */
export function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  stroke = "currentColor",
  fill = "none",
  className,
  roundJoin = true,
  children,
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin={roundJoin ? "round" : undefined}
      className={className}
    >
      {name ? ICON_PATHS[name].map((d) => <path key={d} d={d} />) : children}
    </svg>
  );
}
