import { FirebaseError } from "firebase/app";
import { AUTH_ERRORS, GENERIC_ERROR } from "@/content/auth";

/** An error whose message is already written for the user (from our API or domain validation). */
export class ServerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ServerError";
  }
}

/** Maps any thrown error (ServerError, FirebaseError, or unknown) to a user-safe message. */
export function getErrorMessage(error: unknown, fallback = GENERIC_ERROR): string {
  if (error instanceof ServerError) return error.message;
  const code = error instanceof FirebaseError ? error.code : "";
  return AUTH_ERRORS[code] ?? fallback;
}
