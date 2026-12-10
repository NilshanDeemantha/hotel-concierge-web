"use client";

import { useSearchParams } from "next/navigation";
import { AuthForm } from "./AuthForm";

/** Sign-up form that picks up a one-time WhatsApp invite from `?invite=` (needs a Suspense boundary). */
export function SignupForm() {
  const invite = useSearchParams().get("invite") ?? "";
  return <AuthForm mode="signup" invite={invite} />;
}
