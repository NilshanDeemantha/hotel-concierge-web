import { firebaseConfig } from "@/config/firebase";
import { CHAT_LIMITS } from "@/constants/domain";
import type { ChatDocument, ChatPayment } from "@/types/chat";

// Only photos from our own Storage bucket are shown; any other link in a message is ignored.
const PHOTO_PREFIX = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o/`;

export function photosOf(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((url): url is string => typeof url === "string" && url.startsWith(PHOTO_PREFIX))
    : [];
}

// Only a Stripe Checkout address is ever offered as a payment link, whatever a message says.
const CHECKOUT_PREFIX = "https://checkout.stripe.com/";

export function paymentOf(value: unknown): ChatPayment | undefined {
  const { url, expiresAt, status } = (value ?? {}) as Partial<ChatPayment>;
  if (
    typeof url === "string" &&
    url.startsWith(CHECKOUT_PREFIX) &&
    typeof expiresAt === "string" &&
    !Number.isNaN(Date.parse(expiresAt))
  ) {
    return {
      url,
      expiresAt,
      status: status === "paid" || status === "closed" ? status : undefined,
    };
  }
  return undefined;
}

// Only a file from the menus folder of our own bucket is ever offered, whatever a message says.
const FILE_PREFIX = `${PHOTO_PREFIX}menus%2F`;

export function documentOf(value: unknown): ChatDocument | undefined {
  const { url, name } = (value ?? {}) as Partial<ChatDocument>;
  if (
    typeof url === "string" &&
    url.startsWith(FILE_PREFIX) &&
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.length <= CHAT_LIMITS.maxFileNameChars
  ) {
    return { url, name };
  }
  return undefined;
}
