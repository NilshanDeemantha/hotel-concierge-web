import type { Metadata } from "next";
import { Suspense } from "react";
import { AUTH_COPY } from "@/content/auth";
import { AuthForm, SignupForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: AUTH_COPY.signup.pageTitle };

export default function Page() {
  // The static page shows the plain form; the browser swaps in the WhatsApp invite form when `?invite=` is set.
  return (
    <Suspense fallback={<AuthForm mode="signup" />}>
      <SignupForm />
    </Suspense>
  );
}
