"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthForm } from "./AuthForm";

const hasInvite = (params: URLSearchParams) => params.has("invite") || params.has("staffInvite");

/**
 * Sign-up form picking up a WhatsApp guest `?invite=` or admin staff `?staffInvite=` (needs a Suspense boundary).
 * The token is a secret, so it is moved from the address into this history entry's state: analytics loaded on a later
 * page never sees it, and it still survives a refresh or Back.
 */
export function SignupForm() {
  const params = useSearchParams();
  const [link] = useState(() =>
    hasInvite(params) ? new URLSearchParams(params) : new URLSearchParams(window.history.state?.signupLink ?? params),
  );

  useEffect(() => {
    const { search, pathname } = window.location;
    if (!hasInvite(new URLSearchParams(search))) return;
    window.history.replaceState({ ...window.history.state, signupLink: search }, "", pathname);
  }, []);

  return (
    <AuthForm
      mode="signup"
      invite={link.get("invite") ?? ""}
      staffInvite={link.get("staffInvite") ?? ""}
      invitedEmail={link.get("email") ?? ""}
    />
  );
}
