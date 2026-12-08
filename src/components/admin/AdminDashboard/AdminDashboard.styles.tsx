import { tw } from "@/styles/tw";

export const AdminShell = tw("div", "flex min-h-dvh flex-col @3xl:flex-row");
export const AdminMain = tw("main", "@container min-w-0 flex-1 px-4 pb-6 @xl:px-8");
export const AdminHeaderBar = tw("div", "flex items-center justify-between gap-3 py-4");
export const AdminAccessFallback = tw("main", "px-4 py-8 @xl:px-8");
