import {
  REVIEW_CATEGORIES,
  REVIEW_LIMITS,
  ReviewCategoryEnum,
  ReviewOptionEnum,
} from "@/constants/domain";
import type { ChatReview, ReviewCategory, ReviewOption } from "@/types/chat";

const STAR_OPENERS: Record<number, string> = {
  5: "Had a wonderful",
  4: "Had a great",
  3: "Had a pleasant",
  2: "Had a mixed",
  1: "Had a disappointing",
};

const CATEGORY_LABELS: Record<ReviewCategory, string> = {
  [ReviewCategoryEnum.ROOM]: "Room",
  [ReviewCategoryEnum.FOOD]: "Food",
  [ReviewCategoryEnum.PLACE]: "Place & Location",
  [ReviewCategoryEnum.VALUE]: "Value for Money",
  [ReviewCategoryEnum.SERVICE]: "Staff & Service",
};

const OPTION_LABELS: Record<ReviewOption, string> = {
  [ReviewOptionEnum.EXCELLENT]: "Excellent",
  [ReviewOptionEnum.GOOD]: "Good",
  [ReviewOptionEnum.NORMAL]: "Normal",
  [ReviewOptionEnum.BAD]: "Bad",
};

/** Concise room label combining room name, room type, and room number. */
export function formatReviewRoomSummary(review: ChatReview): string {
  const base = review.roomName || review.roomType || "our room";
  const extras = [
    review.roomType && review.roomType !== base ? review.roomType : "",
    review.roomNumber ? `Room ${review.roomNumber}` : "",
  ].filter(Boolean);
  return extras.length > 0 ? `${base} (${extras.join(", ")})` : base;
}

/** Composes an editable Google review draft from stay details, selected stars, category ratings, and optional note. */
export function composeGoogleReviewMessage(
  review: ChatReview,
  input: {
    stars: number;
    ratings: Partial<Record<ReviewCategory, ReviewOption>>;
    note: string;
  },
): string {
  const opener = STAR_OPENERS[input.stars] ?? "Stayed for a";
  const staySpan = review.nights > 0 ? `${review.nights}-night stay` : "stay";
  const room = formatReviewRoomSummary(review);
  const boardSuffix = review.mealPlan ? ` on ${review.mealPlan}` : "";

  const blocks: string[] = [
    `${opener} ${staySpan} at Thambili Bay Hotel in ${room}${boardSuffix}.`,
  ];

  const ratingLines: string[] = [];
  if (input.stars >= REVIEW_LIMITS.minStars && input.stars <= REVIEW_LIMITS.maxStars) {
    ratingLines.push(`Overall rating: ${input.stars}/5 stars`);
  }
  for (const category of REVIEW_CATEGORIES) {
    const choice = input.ratings[category];
    if (choice) {
      ratingLines.push(`• ${CATEGORY_LABELS[category]}: ${OPTION_LABELS[choice]}`);
    }
  }
  if (ratingLines.length > 0) {
    blocks.push(ratingLines.join("\n"));
  }

  const trimmedNote = input.note.trim();
  if (trimmedNote) {
    blocks.push(trimmedNote);
  }

  return blocks.join("\n\n").slice(0, REVIEW_LIMITS.maxMessageChars);
}

/** Renders a compact star glyph string (e.g., "★★★★★"). */
export function formatStarGlyphs(stars: number): string {
  const clamped = Math.max(0, Math.min(REVIEW_LIMITS.maxStars, Math.round(stars)));
  return `${"★".repeat(clamped)}${"☆".repeat(REVIEW_LIMITS.maxStars - clamped)}`;
}
