import { useEffect, useState } from "react";

const MAX_TIMEOUT_MS = 2 ** 31 - 1;

/** Returns true once `Date.now() >= expiresAtMs`, flipping automatically when the deadline arrives. */
export function useIsExpired(expiresAtMs: number): boolean {
  const [now, setNow] = useState(() => Date.now());
  const expired = now >= expiresAtMs;

  useEffect(() => {
    const remaining = expiresAtMs - Date.now();
    if (remaining <= 0) return;
    const timer = setTimeout(() => setNow(Date.now()), Math.min(remaining, MAX_TIMEOUT_MS));
    return () => clearTimeout(timer);
  }, [expiresAtMs]);

  return expired;
}
