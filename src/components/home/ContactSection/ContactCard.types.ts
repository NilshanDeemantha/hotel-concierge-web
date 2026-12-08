import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

export type ContactCardProps = {
  icon: IconName;
  label: string;
  children: ReactNode;
};
