// NEXT_PUBLIC_* values must be read as literal `process.env.NEXT_PUBLIC_X` so Next can inline them.
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Local testing only: set this to use the Firebase emulator instead of the live project.
export const AUTH_EMULATOR_URL = process.env.NEXT_PUBLIC_AUTH_EMULATOR_URL;
export const FIRESTORE_EMULATOR_HOST = process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST;
export const STORAGE_EMULATOR_HOST = process.env.NEXT_PUBLIC_STORAGE_EMULATOR_HOST;

// Google Tag Manager container ID for analytics tracking (overrideable per environment).
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "GTM-KXBQPM38";
