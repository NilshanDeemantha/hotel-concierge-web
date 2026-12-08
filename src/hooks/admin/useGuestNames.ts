import { useEffect, useRef, useState } from "react";
import { CONVERSATIONS_TEXT } from "@/content/admin/conversations";
import { fetchGuestDisplayName } from "@/services/users.service";

/**
 * Resolves and caches guest display names by UID for the lifetime of the view.
 * Deduplicates requests per UID and guards against updates after unmount.
 */
export function useGuestNames(uids: string[]): Record<string, string> {
  const [names, setNames] = useState<Record<string, string>>({});
  const requestedRef = useRef(new Set<string>());
  const cacheKey = [...new Set(uids)].sort().join(",");

  useEffect(() => {
    const missing = cacheKey.split(",").filter((uid) => uid && !requestedRef.current.has(uid));
    if (missing.length === 0) return;

    let active = true;
    missing.forEach((uid) => requestedRef.current.add(uid));

    Promise.all(missing.map((uid) => fetchGuestDisplayName(uid))).then((resolved) => {
      if (!active) return;
      setNames((prev) => {
        const next = { ...prev };
        missing.forEach((uid, index) => {
          next[uid] = resolved[index] ?? CONVERSATIONS_TEXT.unknownGuest;
        });
        return next;
      });
    });

    return () => {
      active = false;
    };
  }, [cacheKey]);

  return names;
}
