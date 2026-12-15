"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AuthSidePanel } from "@/components/auth/AuthSidePanel";
import { SignedInCard } from "@/components/auth/SignedInCard";
import { Button } from "@/components/ui/Button";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { AUTH_LIMITS } from "@/constants/domain";
import { ROUTES } from "@/constants/routes";
import { AUTH_COPY, AUTH_TEXT } from "@/content/auth";
import { PageTitle } from "@/styles/elements";
import {
  AuthCardFrame,
  AuthColumn,
  AuthContainer,
  AuthDemoNote,
  AuthFormFields,
  AuthIntro,
  AuthMain,
  AuthSwitch,
  AuthSwitchLink,
} from "./AuthForm.styles";
import type { AuthFormProps } from "./AuthForm.types";
import { ProfileFields } from "./ProfileFields";
import { useAuthForm } from "./useAuthForm";

export function AuthForm({ mode, invite = "" }: AuthFormProps) {
  const copy = AUTH_COPY[mode];
  const { user, isAdmin, isRestaurant, isRoomService, values, setters, busy, handleSubmit } = useAuthForm(mode, invite);
  const router = useRouter();

  // Signed-in staff belong on their console rather than the public auth form.
  useEffect(() => {
    if (isAdmin) router.replace(ROUTES.admin);
    else if (isRestaurant) router.replace(ROUTES.restaurant);
    else if (isRoomService) router.replace(ROUTES.roomService);
  }, [isAdmin, isRestaurant, isRoomService, router]);

  return (
    <AuthMain>
      <AuthColumn>
        <AuthContainer>
          {/* Wait for staff role resolution so staff never see the guest card flash before redirect. */}
          {user && isAdmin === false && isRestaurant === false && isRoomService === false ? (
            <SignedInCard user={user} />
          ) : null}

          {!user ? (
            <>
              <PageTitle>{invite ? AUTH_TEXT.inviteTitle : copy.title}</PageTitle>
              <AuthIntro>{invite ? AUTH_TEXT.inviteIntro : copy.intro}</AuthIntro>

              <AuthCardFrame variant="elevated">
                <AuthFormFields onSubmit={handleSubmit}>
                  {mode === "signup" ? (
                    <ProfileFields
                      name={values.name}
                      phone={values.phone}
                      onNameChange={setters.setName}
                      onPhoneChange={setters.setPhone}
                      phoneRequired={Boolean(invite)}
                    />
                  ) : null}
                  <TextField
                    label={AUTH_TEXT.emailLabel}
                    type="email"
                    autoComplete="email"
                    placeholder={AUTH_TEXT.emailPlaceholder}
                    required
                    value={values.email}
                    onChange={(event) => setters.setEmail(event.target.value)}
                  />
                  <PasswordField
                    id="auth-password"
                    value={values.password}
                    onChange={setters.setPassword}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={mode === "signup" ? AUTH_LIMITS.minPasswordLength : undefined}
                    hint={mode === "signup" ? AUTH_TEXT.passwordHint : undefined}
                  />

                  <Button type="submit" fullWidth disabled={busy || user === undefined}>
                    {busy ? copy.busy : copy.submit}
                  </Button>
                  <AuthDemoNote>{AUTH_TEXT.demoNote}</AuthDemoNote>
                </AuthFormFields>
              </AuthCardFrame>

              <AuthSwitch>
                {copy.switchText} <AuthSwitchLink href={copy.switchHref}>{copy.switchLink}</AuthSwitchLink>
              </AuthSwitch>
            </>
          ) : null}
        </AuthContainer>
      </AuthColumn>

      <AuthSidePanel />
    </AuthMain>
  );
}
