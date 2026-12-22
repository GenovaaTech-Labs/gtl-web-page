"use server";

import { revalidatePath } from "next/cache";
import { saveReview, type NewReview } from "@/lib/reviews-store";
import { REVIEW_LIMITS, validateReview } from "@/lib/review-validation";

export type SaveReviewResult = { ok: true } | { ok: false; message: string };

/** Saves a review and refreshes the home page so it shows straight away. */
export async function submitReview(
  input: NewReview,
): Promise<SaveReviewResult> {
  const clean: NewReview = {
    name: String(input?.name ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.name),
    email: String(input?.email ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.email),
    phone: String(input?.phone ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.phone),
    organization: String(input?.organization ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.organization),
    project: String(input?.project ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.project),
    text: String(input?.text ?? "")
      .trim()
      .slice(0, REVIEW_LIMITS.review),
  };
  if (Object.keys(validateReview(clean)).length > 0) {
    return { ok: false, message: "Please check the form and try again." };
  }
  try {
    await saveReview(clean);
  } catch (error) {
    console.error("Could not save review:", error);
    return {
      ok: false,
      message:
        "Sorry, we couldn't save your review right now. Please try again later.",
    };
  }
  revalidatePath("/");
  return { ok: true };
}
