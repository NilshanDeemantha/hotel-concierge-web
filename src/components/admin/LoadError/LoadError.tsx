"use client";

import { useEffect } from "react";
import { toast } from "react-toastify";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { RetryButton } from "./LoadError.styles";
import type { LoadErrorProps } from "./LoadError.types";

/** Displays a failed Firestore subscription error with a toast notification and retry action. */
export function LoadError({ message, onRetry }: LoadErrorProps) {
  useEffect(() => {
    if (message) toast.error(message);
  }, [message]);

  if (!message) return null;

  return (
    <>
      <StatusNotice tone="mutedSm">{message}</StatusNotice>
      <RetryButton variant="outline" size="sm" onClick={onRetry}>
        {ADMIN_TEXT.retry}
      </RetryButton>
    </>
  );
}
