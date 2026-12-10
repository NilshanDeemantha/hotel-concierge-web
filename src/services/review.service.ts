import type { ReviewSubmissionInput, ReviewSubmissionResponse } from "@/types/chat";
import { authenticatedPost } from "./http.service";

/** Persists a guest's check-out review submission and marks their chat invite message as submitted. */
export async function submitGuestReview(payload: ReviewSubmissionInput): Promise<ReviewSubmissionResponse> {
  return authenticatedPost<ReviewSubmissionResponse>("submit_review", payload);
}
