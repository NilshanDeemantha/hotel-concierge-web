import { tw } from "@/styles/tw";
import type { StatusNoticeTone } from "./StatusNotice.types";

const STATUS_NOTICE_TONES: Record<StatusNoticeTone, string> = {
  muted: "text-muted",
  mutedSm: "text-sm text-muted",
  error: "text-sm font-semibold text-danger-ink",
};

export const StyledStatusNotice = tw(
  "p",
  ({ $tone = "muted" }: { $tone?: StatusNoticeTone }) => STATUS_NOTICE_TONES[$tone],
);
