import { ReviewCategoryEnum, ReviewOptionEnum } from "@/constants/domain";
import type { ReviewCategory, ReviewOption } from "@/types/chat";

export const REVIEW_TEXT = {
  cardEyebrow: "Google Review",
  cardPendingNote: "Your selected stars and feedback will be prepared to post as a public Google review.",
  cardActionCta: "Add Google Review",
  cardWaitingAdmin: "Waiting for guest Google review",
  cardSubmittedBadge: (stars?: number) =>
    stars ? `Google review ready · ${stars}/5` : "Google review saved",
  cardCopyAndOpen: "Copy & open Google Maps",
  cardOpenGoogleMaps: "Open Google Maps",
  cardCopiedToast: "Review copied! Paste it and select your stars on Google Maps.",

  modalEyebrow: "Public Google Review · Thambili Bay Hotel",
  modalTitle: "Share your stay on Google",
  modalClose: "Close Google review modal",
  modalGoogleNoticeTitle: "This will be added as a public Google review",
  modalGoogleNoticeBody:
    "Your stars and category ratings will be combined into a review message for Thambili Bay Hotel on Google Maps. When you continue, we will save your feedback, copy the message to your clipboard, and open Google Maps so you can pick your stars and paste it to post.",

  starsHeading: "Overall star rating",
  starsHint: "Tap to choose 1 to 5 stars for Google Maps",
  starLabels: {
    1: "1 / 5 — Poor",
    2: "2 / 5 — Fair",
    3: "3 / 5 — Good",
    4: "4 / 5 — Very good",
    5: "5 / 5 — Excellent",
  } as Record<number, string>,

  categoriesHeading: "Rate each part of your stay",
  categoriesProgress: (done: number, total: number) => `${done} / ${total} rated`,
  categories: [
    {
      key: ReviewCategoryEnum.ROOM as ReviewCategory,
      label: "Room",
      description: "Comfort, cleanliness, amenities & view",
    },
    {
      key: ReviewCategoryEnum.FOOD as ReviewCategory,
      label: "Food",
      description: "Breakfast, dining quality & flavours",
    },
    {
      key: ReviewCategoryEnum.PLACE as ReviewCategory,
      label: "Place & Location",
      description: "Atmosphere, coastal setting & surroundings",
    },
    {
      key: ReviewCategoryEnum.VALUE as ReviewCategory,
      label: "Value for Money",
      description: "Overall experience for the price paid",
    },
    {
      key: ReviewCategoryEnum.SERVICE as ReviewCategory,
      label: "Staff & Service",
      description: "Warmth, hospitality & responsiveness",
    },
  ],
  options: [
    { key: ReviewOptionEnum.EXCELLENT as ReviewOption, label: "Excellent" },
    { key: ReviewOptionEnum.GOOD as ReviewOption, label: "Good" },
    { key: ReviewOptionEnum.NORMAL as ReviewOption, label: "Normal" },
    { key: ReviewOptionEnum.BAD as ReviewOption, label: "Bad" },
  ],

  noteLabel: "Anything else to add? (optional)",
  notePlaceholder: "Mention a favourite dish, staff member, or highlight from your stay...",
  previewLabel: "Google review message preview",
  previewHint: "Auto-filled from your selections above. You can edit the wording before posting on Google.",
  resetDraft: "Reset to auto-draft",
  googleConsentLabel: "I understand this message is being prepared to add as my public Google review on Google Maps.",

  submitCta: "Save, Copy & Open Google Review",
  submittingCta: "Saving review…",
  cancelCta: "Cancel",

  validationStars: "Please select an overall star rating (1 to 5 stars).",
  validationCategories: "Please select Excellent, Good, Normal, or Bad for every category.",
  validationMessage: "Please make sure your review message is not empty.",
  validationConsent: "Please confirm that you understand this will be added as a Google review.",

  handoffTitle: "Your Google review is ready!",
  handoffCopied: "We saved your feedback and copied your review message to the clipboard.",
  handoffCopyFailed: "We saved your feedback. Copy your review message below before posting on Google Maps.",
  handoffStepStars: (stars: number) => `Select ${stars} ${stars === 1 ? "star" : "stars"} on Google Maps`,
  handoffStepPaste: "Paste your review message into the Google review box and tap Post",
  handoffCopyBtn: "Copy review text",
  handoffCopiedBtn: "Copied!",
  handoffOpenGoogleBtn: "Open Google Maps to Post",
  handoffDoneBtn: "Done",
} as const;
