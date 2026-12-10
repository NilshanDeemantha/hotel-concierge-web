import { TextField } from "@/components/ui/TextField";
import { AUTH_LIMITS, VALIDATION_PATTERNS } from "@/constants/domain";
import { AUTH_TEXT } from "@/content/auth";
import type { ProfileFieldsProps } from "./AuthForm.types";

/** Additional guest profile inputs shown during sign-up. */
export function ProfileFields({ name, phone, onNameChange, onPhoneChange, phoneRequired = false }: ProfileFieldsProps) {
  return (
    <>
      <TextField
        label={AUTH_TEXT.nameLabel}
        type="text"
        autoComplete="name"
        placeholder={AUTH_TEXT.namePlaceholder}
        required
        maxLength={AUTH_LIMITS.maxNameLength}
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
      />
      <TextField
        label={
          phoneRequired ? (
            AUTH_TEXT.invitePhoneLabel
          ) : (
            <span>
              {`${AUTH_TEXT.phoneLabel} `}
              <span className="font-normal text-muted">{AUTH_TEXT.phoneOptional}</span>
            </span>
          )
        }
        hint={phoneRequired ? AUTH_TEXT.invitePhoneHint : undefined}
        required={phoneRequired}
        type="tel"
        autoComplete="tel"
        placeholder={AUTH_TEXT.phonePlaceholder}
        pattern={VALIDATION_PATTERNS.phone}
        title={AUTH_TEXT.phoneHint}
        value={phone}
        onChange={(event) => onPhoneChange(event.target.value)}
      />
    </>
  );
}
