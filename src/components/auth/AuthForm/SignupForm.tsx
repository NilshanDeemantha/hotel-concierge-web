"use client";

import { useSearchParams } from "next/navigation";
import { AuthForm } from "./AuthForm";

/** Sign-up form picking up a WhatsApp guest `?invite=` or admin staff `?staffInvite=` (needs a Suspense boundary). */
export function SignupForm() {
  const params = useSearchParams();
  const invite = params.get("invite") ?? "";
  const staffInvite = params.get("staffInvite") ?? "";
  const invitedEmail = params.get("email") ?? "";
  return <AuthForm mode="signup" invite={invite} staffInvite={staffInvite} invitedEmail={invitedEmail} />;
}
