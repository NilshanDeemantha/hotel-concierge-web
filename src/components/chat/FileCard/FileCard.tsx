import { Icon } from "@/components/ui/Icon";
import { CHAT_TEXT } from "@/content/chat";
import type { ChatDocument } from "@/components/chat/ChatPanel/ChatPanel.types";

/** A file Xenia sent (the menu PDF): its name and an Open link. The link opens in a new tab, where it can be saved. */
export function FileCard({ document }: { document: ChatDocument }) {
  return (
    <a
      href={document.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={CHAT_TEXT.openFile(document.name)}
      className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2.5 text-ink no-underline"
    >
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
        <Icon size={22}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </Icon>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{document.name}</span>
        <span className="block text-[13px] text-muted">{CHAT_TEXT.fileKind}</span>
      </span>
      <span className="shrink-0 rounded-full bg-brand px-3.5 py-1.5 text-sm font-semibold text-white">{CHAT_TEXT.fileOpen}</span>
    </a>
  );
}
