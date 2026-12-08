import { ChatCta } from "@/components/chat/ChatCta";
import { tw } from "@/styles/tw";

export const LauncherButton = tw(
  ChatCta,
  "fixed right-5 bottom-5 z-40 flex size-15 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_rgba(30,42,40,0.3)] [&>svg]:size-7",
);
export const ScreenReaderText = tw("span", "sr-only");
