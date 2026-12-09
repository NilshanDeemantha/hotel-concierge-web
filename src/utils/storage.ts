import { STORAGE_KEYS } from "@/constants/domain";

/** Safe sessionStorage wrapper: private browsing modes can throw on storage access. */
export function readSessionItem(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeSessionItem(key: string, value: string | null): void {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function rememberChatState(value: "open" | "closed" | null): void {
  writeSessionItem(STORAGE_KEYS.chatPanel, value);
}

export function wasChatClosed(): boolean {
  return readSessionItem(STORAGE_KEYS.chatPanel) === "closed";
}

export function rememberChatDraft(draft: string | null): void {
  writeSessionItem(STORAGE_KEYS.chatDraft, draft && draft.trim() ? draft : null);
}

export function readChatDraft(): string {
  return readSessionItem(STORAGE_KEYS.chatDraft) ?? "";
}
