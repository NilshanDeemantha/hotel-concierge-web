import { tw } from "@/styles/tw";

export const FileCardLink = tw(
  "a",
  "flex min-h-14 items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2.5 text-ink no-underline",
);
export const FileCardIconBox = tw("span", "grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand");
export const FileCardMeta = tw("span", "min-w-0 flex-1");
export const FileCardName = tw("span", "block truncate font-semibold");
export const FileCardKind = tw("span", "block text-[13px] text-muted");
export const FileCardOpenPill = tw("span", "shrink-0 rounded-full bg-brand px-3.5 py-1.5 text-sm font-semibold text-white");
