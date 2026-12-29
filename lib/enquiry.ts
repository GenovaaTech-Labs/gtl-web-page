import { INTERNSHIP_PLANS, INTERNSHIP_TRACKS, TRAINING } from "@/lib/content";

export const CONTACT_EMAIL = "connect@genovaatechlabs.com";

/**
 * Formspree form that receives every enquiry from the /contact form.
 * Create a form at https://formspree.io, then paste its ID here – the part after /f/ in the
 * form's endpoint, e.g. "https://formspree.io/f/abcdwxyz" → "abcdwxyz".
 * Submissions are emailed to the address you set in Formspree (and kept in its dashboard).
 * While this is empty the form shows a "please WhatsApp / email us" message instead of sending.
 */
export const FORMSPREE_FORM_ID = "mljnlwrg";

/** Program names for the enquiry form – kept in sync with the Training section. */
export const COURSES: readonly string[] = TRAINING.map((program) => program.title);

/** Internship options – kept in sync with the Internships section. */
export const INTERNSHIP_DURATIONS: readonly string[] = INTERNSHIP_PLANS.map((plan) => plan.duration);
export const INTERNSHIP_TRACK_NAMES: readonly string[] = INTERNSHIP_TRACKS.map((track) => track.title);

export const ENQUIRY_TYPES = {
  internship: "Internship Application",
  project: "Custom / Student Project",
  consultancy: "R&D / Consultancy",
  training: "Training Registration",
  general: "General Enquiry",
} as const;

export type EnquiryType = keyof typeof ENQUIRY_TYPES;

export function isEnquiryType(value: unknown): value is EnquiryType {
  return typeof value === "string" && Object.hasOwn(ENQUIRY_TYPES, value);
}

/** Enquiry types where the visitor is a student (asks for college instead of company). */
export const STUDENT_TYPES: readonly EnquiryType[] = ["internship", "training"];

export type EnquiryField =
  | "type"
  | "name"
  | "email"
  | "phone"
  | "organization"
  | "course"
  | "duration"
  | "track"
  | "promo"
  | "message";

export type EnquiryResult =
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<EnquiryField, string>>;
    };
