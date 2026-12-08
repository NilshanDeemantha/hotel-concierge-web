import { onSnapshot, type FirestoreError, type Query, type QuerySnapshot } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { ADMIN_TEXT } from "@/content/admin/common";

const mapFirestoreError = (error: FirestoreError): string =>
  error.code === "permission-denied" ? ADMIN_TEXT.permissionDenied : ADMIN_TEXT.loadFailed;

export type LiveQueryResult<T> = {
  data: T | undefined;
  error: string;
  loading: boolean;
  retry: () => void;
};

/**
 * Live Firestore query subscription keyed by `key` (null disables the subscription).
 * A new key or retry drops the prior listener; stale snapshots from earlier keys are ignored.
 * `makeQuery` and `toData` must be stable (module-level) to prevent re-subscribing every render.
 */
export function useLiveQuery<T>(
  key: string | null,
  makeQuery: (key: string) => Query,
  toData: (snapshot: QuerySnapshot) => T,
): LiveQueryResult<T> {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ key: string; attempt: number; data?: T; error?: string }>();

  useEffect(() => {
    if (key === null) return;
    return onSnapshot(
      makeQuery(key),
      (snapshot) => setResult({ key, attempt, data: toData(snapshot) }),
      (error) => setResult({ key, attempt, error: mapFirestoreError(error) }),
    );
  }, [key, attempt, makeQuery, toData]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const current = key !== null && result?.key === key && result.attempt === attempt ? result : undefined;

  return {
    data: current?.data,
    error: current?.error ?? "",
    loading: key !== null && !current,
    retry,
  };
}
