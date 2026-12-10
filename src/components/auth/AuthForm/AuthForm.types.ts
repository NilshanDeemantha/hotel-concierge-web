import type { AuthMode } from "@/types/auth";

export type Mode = AuthMode;
export type AuthFormProps = {
  mode: AuthMode;
  /** One-time WhatsApp sign-up link token from `?invite=`; makes the phone required. */
  invite?: string;
};

export type ProfileFieldsProps = {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  phoneRequired?: boolean;
};
