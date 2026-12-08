import type { ReactNode } from "react";

export type StatusNoticeTone = "muted" | "mutedSm" | "error";

export type StatusNoticeProps = {
  tone?: StatusNoticeTone;
  role?: "alert" | "status";
  className?: string;
  children: ReactNode;
};
