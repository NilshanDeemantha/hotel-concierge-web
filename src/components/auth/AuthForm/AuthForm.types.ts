import type { AuthMode } from "@/types/auth";

export type Mode = AuthMode;
export type AuthFormProps = {
  mode: AuthMode;
  /** One-time WhatsApp sign-up link token from `?invite=`; makes the phone required. */
  invite?: string;
  /** Admin-issued staff sign-up invite token from `?staffInvite=`. */
  staffInvite?: string;
  /** Pre-filled email from `?email=` on a staff invite link. */
  invitedEmail?: string;
};

export type ProfileFieldsProps = {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  phoneRequired?: boolean;
};
