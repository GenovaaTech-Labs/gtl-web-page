"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, FORMSPREE_FORM_ID } from "@/lib/enquiry";
import { submitReview } from "@/lib/review-actions";
import {
  REVIEW_LIMITS as MAX,
  validateReview,
  type ReviewField as Field,
} from "@/lib/review-validation";

const inputClass =
  "w-full rounded-xl border border-gray-700 bg-[#0B1120] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/30 aria-[invalid=true]:border-red-500";

const labelClass = "mb-2 block text-sm font-medium text-gray-300";

type Result =
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<Field, string>>;
    };

function read(form: FormData, key: string, multiline = false): string {
  const value = form.get(key);
  if (typeof value !== "string") return "";
  return multiline ? value.trim() : value.trim().replace(/\s+/g, " ");
}

/** Emails the full review (with contact details) to the team. Failure here doesn't block publishing. */
async function emailReview(
  r: {
    name: string;
    email: string;
    phone: string;
    organization: string;
    project: string;
    text: string;
  },
  gotcha: string,
  published: boolean,
) {
  const payload = new FormData();
  payload.set("_subject", `[Website Review] ${r.name} – ${r.project}`);
  payload.set("_gotcha", gotcha);
  payload.set(
    "Enquiry type",
    published ? "Client review (published on website)" : "Client review (add to website if approved)",
  );
  payload.set("Name", r.name);
  payload.set("email", r.email);
  payload.set("Mobile / WhatsApp", r.phone);
  payload.set("College / Company / Role", r.organization || "—");
  payload.set("Project name", r.project);
  payload.set("Review", r.text);
  try {
    const response = await fetch(
      `https://formspree.io/f/${FORMSPREE_FORM_ID}`,
      {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      },
    );
    if (!response.ok) console.error("Formspree error:", response.status);
    return response.ok;
  } catch (error) {
    console.error("Formspree error:", error);
    return false;
  }
}

/**
 * canPublish: reviews are saved and shown on the page straight away (Supabase, or the local file in dev).
 * Otherwise the review is only emailed, and the team adds approved ones to lib/content.ts.
 */
export default function ReviewForm({ canPublish }: { canPublish: boolean }) {
  const [result, setResult] = useState<Result | null>(null);
  const [pending, setPending] = useState(false);
  const errors = result?.status === "error" ? (result.fieldErrors ?? {}) : {};

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    // Bots fill the hidden honeypot field: pretend it worked and do nothing.
    const gotcha = read(form, "_gotcha");
    if (gotcha) {
      setResult({ status: "success" });
      return;
    }

    const review = {
      name: read(form, "name"),
      email: read(form, "email"),
      phone: read(form, "phone"),
      organization: read(form, "organization"),
      project: read(form, "project"),
      text: read(form, "review", true),
    };

    const fieldErrors = validateReview(review);
    if (Object.keys(fieldErrors).length > 0) {
      setResult({
        status: "error",
        message: "Please fix the highlighted fields.",
        fieldErrors,
      });
      return;
    }

    setPending(true);
    try {
      if (canPublish) {
        const saved = await submitReview(review);
        if (!saved.ok) {
          setResult({ status: "error", message: saved.message });
          return;
        }
        await emailReview(review, gotcha, true);
      } else if (!(await emailReview(review, gotcha, false))) {
        setResult({
          status: "error",
          message: `Sorry, we couldn't send your review right now. Please WhatsApp us or email ${CONTACT_EMAIL}.`,
        });
        return;
      }
      setResult({ status: "success" });
    } catch {
      setResult({
        status: "error",
        message: `Network error – please try again, or WhatsApp us / email ${CONTACT_EMAIL}.`,
      });
    } finally {
      setPending(false);
    }
  }

  if (result?.status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#00BFFF] bg-[#111827] p-10 text-center"
      >
        <p className="text-5xl">🙏</p>
        <h3 className="mt-4 text-2xl font-bold">Thank you for your review!</h3>
        <p className="mt-3 text-gray-400">
          {canPublish
            ? "Your review is now live on this page. We really appreciate it."
            : "We've received it and it will appear on this page soon. We really appreciate it."}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-8 rounded-xl border border-[#00BFFF] px-6 py-3 transition hover:bg-[#00BFFF] hover:text-black"
        >
          Write another review
        </button>
      </div>
    );
  }

  const fieldProps = (name: Field) => ({
    id: `review-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `review-${name}-error` : undefined,
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`review-${name}-error`} className="mt-2 text-sm text-red-400">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-6 rounded-2xl border border-gray-800 bg-[#111827] p-6 text-left md:p-10"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="review-gotcha">Leave this empty</label>
        <input
          id="review-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <h3 className="text-2xl font-bold">
          Worked with us? Share your review
        </h3>
        <p className="mt-2 text-sm text-gray-400">
          Only your name, project name and review are shown on the website –
          your email and mobile number stay private.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="review-name" className={labelClass}>
            Full name *
          </label>
          <input
            {...fieldProps("name")}
            required
            maxLength={MAX.name}
            autoComplete="name"
            className={inputClass}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="review-email" className={labelClass}>
            Email *
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            required
            maxLength={MAX.email}
            autoComplete="email"
            className={inputClass}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="review-phone" className={labelClass}>
            Mobile / WhatsApp *
          </label>
          <input
            {...fieldProps("phone")}
            type="tel"
            required
            maxLength={MAX.phone}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="review-organization" className={labelClass}>
            College / Company / Role
          </label>
          <input
            {...fieldProps("organization")}
            maxLength={MAX.organization}
            autoComplete="organization"
            placeholder="e.g. B.Tech ECE, XYZ College"
            className={inputClass}
          />
          {errorText("organization")}
        </div>
        <div>
          <label htmlFor="review-project" className={labelClass}>
            Project name *
          </label>
          <input
            {...fieldProps("project")}
            required
            maxLength={MAX.project}
            placeholder="e.g. IoT Smart Energy Meter"
            className={inputClass}
          />
          {errorText("project")}
        </div>
      </div>

      <div>
        <label htmlFor="review-review" className={labelClass}>
          Your review *
        </label>
        <textarea
          {...fieldProps("review")}
          required
          rows={5}
          maxLength={MAX.review}
          placeholder="How was your experience working with GenovaaTech Labs?"
          className={inputClass}
        />
        {errorText("review")}
      </div>

      {result?.status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          {result.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-brand-gradient px-6 py-3 font-semibold text-[#04121f] transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit review"}
      </button>
    </form>
  );
}
