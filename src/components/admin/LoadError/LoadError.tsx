"use client";

import { useEffect } from "react";
import { toast } from "react-toastify";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { ADMIN_TEXT } from "@/content/admin/common";
import type { LoadErrorProps } from "./LoadError.types";

/** Displays a failed Firestore subscription error with a toast notification and retry action. */
export function LoadError({ message, onRetry }: LoadErrorProps) {
  useEffect(() => {
    if (message) toast.error(message);
  }, [message]);

  if (!message) return null;

  return (
    <AdminStatePanel
      icon="bell"
      role="alert"
      message={message}
      action={
        <Button variant="outline" size="sm" onClick={onRetry}>
          {ADMIN_TEXT.retry}
        </Button>
      }
    />
  );
}
