"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AUTH_TEXT } from "@/content/auth";
import {
  PasswordFieldGroup,
  PasswordFieldLabel,
  PasswordFrame,
  PasswordHint,
  PasswordInput,
  PasswordToggle,
} from "./PasswordField.styles";
import type { PasswordFieldProps } from "./PasswordField.types";

/** A password input with an accessible show/hide toggle. */
export function PasswordField({ id, value, onChange, autoComplete, minLength, hint }: PasswordFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <PasswordFieldGroup>
      <PasswordFieldLabel htmlFor={id}>{AUTH_TEXT.passwordLabel}</PasswordFieldLabel>
      <PasswordFrame>
        <PasswordInput
          id={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={minLength}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <PasswordToggle
          type="button"
          aria-label={show ? AUTH_TEXT.hidePassword : AUTH_TEXT.showPassword}
          aria-pressed={show}
          onClick={() => setShow((shown) => !shown)}
        >
          <Icon strokeWidth={1.8}>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {show ? <path d="M4 4l16 16" /> : null}
          </Icon>
        </PasswordToggle>
      </PasswordFrame>
      {hint ? <PasswordHint>{hint}</PasswordHint> : null}
    </PasswordFieldGroup>
  );
}
