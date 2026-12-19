import { tw } from "@/styles/tw";
import { cn } from "@/utils/cn";

export const PanelAside = tw(
  "aside",
  "liquid-glass-strong liquid-glass-border-strong fixed inset-0 z-50 flex flex-col overflow-hidden lg:inset-y-3 lg:right-3 lg:left-auto lg:w-[390px] lg:rounded-[28px]",
);

export const PanelHeaderBar = tw(
  "div",
  "liquid-glass-accent relative z-10 flex items-center gap-3 py-3 pr-2 pl-2 text-white lg:pl-4",
);
export const PanelBackButton = tw(
  "button",
  "flex size-11 flex-none items-center justify-center rounded-full transition-colors hover:bg-white/15 lg:hidden",
);
export const PanelCloseButton = tw(
  "button",
  "hidden size-11 flex-none items-center justify-center rounded-full transition-colors hover:bg-white/15 lg:flex",
);
export const PanelAvatar = tw(
  "div",
  "flex size-10 flex-none items-center justify-center rounded-full bg-white/95 font-serif text-xl font-semibold text-brand shadow-sm",
);
export const PanelIdentity = tw("div", "min-w-0 flex-1");
export const PanelAgentName = tw("h2", "font-serif text-lg leading-tight font-semibold");
export const PanelAgentSubtitle = tw("p", "text-[12.5px] text-white/85");

export const MessagesViewport = tw(
  "div",
  "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-gradient-to-b from-white/25 via-transparent to-brand-soft/20 p-4",
);
export const DemoBanner = tw(
  "p",
  "liquid-glass-pill self-center rounded-full px-3.5 py-1.5 text-center text-[12px] text-muted",
);
export const GreetingBubble = tw(
  "p",
  "liquid-glass liquid-glass-border max-w-[85%] self-start rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[15px] text-ink",
);
export const MessageGroup = tw("div", ({ $isUser }: { $isUser: boolean }) =>
  cn("flex max-w-[85%] flex-col gap-1", $isUser ? "self-end" : "self-start"),
);
export const MessageBubble = tw("div", ({ $isUser }: { $isUser: boolean }) =>
  $isUser
    ? "liquid-glass-accent max-w-full self-end rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[15px] break-words whitespace-pre-wrap text-white"
    : "liquid-glass liquid-glass-border flex max-w-full flex-col gap-2 self-start rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[15px] break-words whitespace-pre-wrap text-ink",
);
export const MessageTimestamp = tw("span", ({ $isUser }: { $isUser: boolean }) =>
  cn("px-1 text-[11px] font-medium text-muted tabular-nums", $isUser ? "self-end" : "self-start"),
);
export const ChannelTag = tw("span", "block text-[11px] font-semibold tracking-wide uppercase opacity-70");
export const TypingIndicator = tw("p", "self-start px-1 text-[13px] text-muted");

export const ComposerWrapper = tw(
  "div",
  "relative z-10 border-t border-white/55 bg-white/45 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-xl",
);
export const ComposerForm = tw("form", "flex items-center gap-2");
export const ComposerInput = tw(
  "input",
  "liquid-glass-pill h-11 min-w-0 flex-1 rounded-full px-4 text-base text-ink placeholder:text-muted focus:border-brand/40 focus:outline-none",
);
export const ComposerSendButton = tw(
  "button",
  "liquid-glass-accent flex size-11 flex-none items-center justify-center rounded-full text-white transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100",
);
export const ComposerRecording = tw(
  "p",
  "liquid-glass-pill flex h-11 min-w-0 flex-1 items-center rounded-full px-4 text-base text-ink",
);
export const ComposerCancelButton = tw(
  "button",
  "liquid-glass-pill flex size-11 flex-none items-center justify-center rounded-full text-ink transition-transform hover:scale-105",
);
export const ComposerDisclaimer = tw("p", "mt-1.5 text-center text-[11.5px] text-muted");
