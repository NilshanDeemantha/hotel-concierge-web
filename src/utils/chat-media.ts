import { firebaseConfig } from "@/config/firebase";
import { CHAT_LIMITS, GOOGLE_REVIEW_URL, REVIEW_LIMITS } from "@/constants/domain";
import type { ChatChannel, ChatDocument, ChatPayment, ChatReview, ChatVoice } from "@/types/chat";

export function channelOf(value: unknown): ChatChannel | undefined {
  return value === "whatsapp" ? value : undefined;
}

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

// Only a voice note from the voice folder of our own bucket is ever played, whatever a message says.
const VOICE_PREFIX = `${PHOTO_PREFIX}voice%2F`;

export function voiceOf(value: unknown): ChatVoice | undefined {
  const { url, transcript } = (value ?? {}) as Partial<ChatVoice>;
  if (typeof url !== "string" || !url.startsWith(VOICE_PREFIX)) return undefined;
  return { url, transcript: typeof transcript === "string" ? transcript.trim() || undefined : undefined };
}

function stringField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// Only our official Google Maps review URL is ever offered on a review card, whatever a message says.
export function reviewOf(value: unknown): ChatReview | undefined {
  if (!value || typeof value !== "object") return undefined;
  const raw = value as Partial<ChatReview>;
  const bookingId = stringField(raw.bookingId);
  const googleReviewUrl = stringField(raw.googleReviewUrl);
  if (!bookingId || googleReviewUrl !== GOOGLE_REVIEW_URL) return undefined;

  const status = raw.status === "submitted" ? "submitted" : "pending";
  const stars =
    typeof raw.stars === "number" &&
    Number.isInteger(raw.stars) &&
    raw.stars >= REVIEW_LIMITS.minStars &&
    raw.stars <= REVIEW_LIMITS.maxStars
      ? raw.stars
      : undefined;
  const reviewText = stringField(raw.reviewText) || undefined;
  const nights = typeof raw.nights === "number" && Number.isFinite(raw.nights) && raw.nights > 0 ? Math.round(raw.nights) : 0;

  return {
    bookingId,
    reference: stringField(raw.reference),
    roomName: stringField(raw.roomName),
    roomType: stringField(raw.roomType),
    roomNumber: stringField(raw.roomNumber),
    mealPlan: stringField(raw.mealPlan),
    checkIn: stringField(raw.checkIn),
    checkOut: stringField(raw.checkOut),
    nights,
    googleReviewUrl,
    status,
    stars,
    reviewText,
  };
}
