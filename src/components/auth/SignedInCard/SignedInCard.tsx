"use client";

import { Card } from "@/components/ui/Card";
import { AUTH_TEXT } from "@/content/auth";
import { signOutUser } from "@/services/auth.service";
import { SignedInEmail, SignedInHeading, SignOutButton } from "./SignedInCard.styles";
import type { SignedInCardProps } from "./SignedInCard.types";

export function SignedInCard({ user }: SignedInCardProps) {
  return (
    <Card variant="elevated">
      <SignedInHeading>
        {AUTH_TEXT.hello}
        {user.displayName ? `, ${user.displayName}` : ""}
      </SignedInHeading>
      <SignedInEmail>{user.email}</SignedInEmail>
      <SignOutButton fullWidth onClick={() => void signOutUser()}>
        {AUTH_TEXT.signOut}
      </SignOutButton>
    </Card>
  );
}
