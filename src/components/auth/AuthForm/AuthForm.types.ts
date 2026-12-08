import type { AuthMode } from "@/types/auth";

export type Mode = AuthMode;
export type AuthFormProps = { mode: AuthMode };

export type ProfileFieldsProps = {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
};
