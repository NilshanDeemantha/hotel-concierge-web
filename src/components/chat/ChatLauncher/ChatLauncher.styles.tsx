import { ChatCta } from "@/components/chat/ChatCta";
import { tw } from "@/styles/tw";

export const LauncherButton = tw(
  ChatCta,
  "liquid-glass-accent liquid-glass-interactive fixed right-5 bottom-5 z-40 flex size-15 items-center justify-center rounded-full text-white hover:scale-105 [&>svg]:size-7",
);
export const ScreenReaderText = tw("span", "sr-only");
