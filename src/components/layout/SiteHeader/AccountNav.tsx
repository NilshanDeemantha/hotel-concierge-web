"use client";

import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import { HEADER_TEXT } from "@/content/site";
import { useAuthUser } from "@/hooks/useAuthUser";
import { signOutUser } from "@/services/auth.service";
import { AccountNavBar, AccountUserLabel, LoginLinkButton } from "./SiteHeader.styles";

export function AccountNav() {
  const user = useAuthUser();

  return (
    // Empty while checking so "Log in" never flashes for a signed-in visitor.
    <AccountNavBar aria-label={HEADER_TEXT.accountNavLabel}>
      {user === null ? <LoginLinkButton href={ROUTES.login}>{HEADER_TEXT.login}</LoginLinkButton> : null}
      {user ? (
        <>
          <AccountUserLabel>{user.displayName ?? user.email}</AccountUserLabel>
          <Button variant="outline" size="sm" onClick={() => void signOutUser()}>
            {HEADER_TEXT.signOut}
          </Button>
        </>
      ) : null}
    </AccountNavBar>
  );
}
