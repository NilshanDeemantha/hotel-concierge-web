import { tw } from "@/styles/tw";

export const PanelAside = tw(
  "aside",
  "fixed inset-0 z-50 flex flex-col bg-bg lg:left-auto lg:w-[380px] lg:border-l lg:border-line",
);

export const PanelHeaderBar = tw("div", "flex items-center gap-3 bg-brand py-3 pr-2 pl-2 text-white lg:pl-4");
export const PanelBackButton = tw("button", "flex size-11 flex-none items-center justify-center rounded-full lg:hidden");
export const PanelCloseButton = tw("button", "hidden size-11 flex-none items-center justify-center rounded-full lg:flex");
export const PanelAvatar = tw(
  "div",
  "flex size-10 flex-none items-center justify-center rounded-full bg-white font-serif text-xl font-semibold text-brand",
);
export const PanelIdentity = tw("div", "min-w-0 flex-1");
export const PanelAgentName = tw("h2", "font-serif text-lg leading-tight font-semibold");
export const PanelAgentSubtitle = tw("p", "text-[12.5px]");

export const MessagesViewport = tw("div", "flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4");
export const DemoBanner = tw(
  "p",
  "self-center rounded-full bg-brand-soft px-3 py-1.5 text-center text-[12.5px] text-muted",
);
export const GreetingBubble = tw(
  "p",
  "max-w-[85%] self-start rounded-2xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5 text-[15px]",
);
export const MessageBubble = tw("div", ({ $isUser }: { $isUser: boolean }) =>
  $isUser
    ? "max-w-[85%] self-end rounded-2xl rounded-br-sm bg-brand px-3.5 py-2.5 text-[15px] break-words whitespace-pre-wrap text-white"
    : "flex max-w-[85%] flex-col gap-2 self-start rounded-2xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5 text-[15px] break-words whitespace-pre-wrap",
);
export const ChannelTag = tw("span", "block text-[11px] font-semibold tracking-wide uppercase opacity-70");
export const TypingIndicator = tw("p", "self-start px-1 text-[13px] text-muted");

export const ComposerWrapper = tw(
  "div",
  "border-t border-line bg-surface px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]",
);
export const ComposerForm = tw("form", "flex items-center gap-2");
export const ComposerInput = tw(
  "input",
  "h-11 min-w-0 flex-1 rounded-full border border-line bg-bg px-4 text-base text-ink placeholder:text-muted",
);
export const ComposerSendButton = tw(
  "button",
  "flex size-11 flex-none items-center justify-center rounded-full bg-brand text-white disabled:opacity-50",
);
export const ComposerRecording = tw(
  "p",
  "flex h-11 min-w-0 flex-1 items-center rounded-full border border-line bg-bg px-4 text-base text-ink",
);
export const ComposerCancelButton = tw(
  "button",
  "flex size-11 flex-none items-center justify-center rounded-full border border-line bg-bg text-ink",
);
export const ComposerDisclaimer = tw("p", "mt-1.5 text-center text-[11.5px] text-muted");
