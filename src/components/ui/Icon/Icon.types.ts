import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

export type IconProps = {
  /** Named icon from the central ICON_PATHS registry. Omit when supplying custom SVG children. */
  name?: IconName;
  size?: number;
  strokeWidth?: number;
  stroke?: string;
  fill?: string;
  className?: string;
  /** Round line joins. Off only where the icon design expects sharp joins. */
  roundJoin?: boolean;
  children?: ReactNode;
};
