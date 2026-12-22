export type ReviewField =
  "name" | "email" | "phone" | "organization" | "project" | "review";

export const REVIEW_LIMITS: Record<ReviewField, number> = {
  name: 100,
  email: 200,
  phone: 20,
  organization: 150,
  project: 150,
  review: 1500,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

/** Shared by the form (instant feedback) and the server action (the real check). */
export function validateReview(r: {
  name: string;
  email: string;
  phone: string;
  organization: string;
  project: string;
  text: string;
}): Partial<Record<ReviewField, string>> {
  const e: Partial<Record<ReviewField, string>> = {};
  if (r.name.length < 2) e.name = "Please enter your name.";
  else if (r.name.length > REVIEW_LIMITS.name) e.name = "Name is too long.";
  if (!EMAIL_RE.test(r.email) || r.email.length > REVIEW_LIMITS.email)
    e.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(r.phone)) e.phone = "Please enter a valid mobile number.";
  if (r.organization.length > REVIEW_LIMITS.organization)
    e.organization = "This is too long.";
  if (r.project.length < 2) e.project = "Please enter your project name.";
  else if (r.project.length > REVIEW_LIMITS.project)
    e.project = "Project name is too long.";
  if (r.text.length < 20)
    e.review = "Please write a little more (at least 20 characters).";
  else if (r.text.length > REVIEW_LIMITS.review)
    e.review = `Please keep your review under ${REVIEW_LIMITS.review} characters.`;
  return e;
}
