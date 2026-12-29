"use client";

import { useState, type FormEvent } from "react";
import {
  CONTACT_EMAIL,
  COURSES,
  ENQUIRY_TYPES,
  FORMSPREE_FORM_ID,
  INTERNSHIP_DURATIONS,
  INTERNSHIP_TRACK_NAMES,
  STUDENT_TYPES,
  type EnquiryField,
  type EnquiryResult,
  type EnquiryType,
} from "@/lib/enquiry";

const inputClass =
  "w-full rounded-xl border border-gray-700 bg-[#0B1120] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/30 aria-[invalid=true]:border-red-500";

const labelClass = "mb-2 block text-sm font-medium text-gray-300";

const MAX = { name: 100, email: 200, phone: 20, organization: 150, promo: 20, message: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;
const PROMO_RE = /^[A-Z0-9-]{3,20}$/;

const SEND_FAILED = `Sorry, we couldn't send your message right now. Please WhatsApp us or email ${CONTACT_EMAIL}.`;

/** Read a form value as a trimmed, single-line string (multi-line only for the message). */
function read(form: FormData, key: string, multiline = false): string {
  const value = form.get(key);
  if (typeof value !== "string") return "";
  return multiline ? value.trim() : value.trim().replace(/\s+/g, " ");
}

export default function EnquiryForm({ initialType }: { initialType: EnquiryType }) {
  const [type, setType] = useState<EnquiryType>(initialType);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [pending, setPending] = useState(false);

  const isStudent = STUDENT_TYPES.includes(type);
  const messageRequired = type === "project" || type === "consultancy" || type === "general";
  const errors = result?.status === "error" ? (result.fieldErrors ?? {}) : {};

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Handle submission manually so the form is NOT reset when something needs fixing.
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const name = read(form, "name");
    const email = read(form, "email");
    const phone = read(form, "phone");
    const organization = read(form, "organization");
    const promo = read(form, "promo").toUpperCase();
    const course = read(form, "course");
    const duration = read(form, "duration");
    const track = read(form, "track");
    const message = read(form, "message", true);

    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    if (!name) fieldErrors.name = "Please enter your name.";
    else if (name.length > MAX.name) fieldErrors.name = "Name is too long.";
    if (!EMAIL_RE.test(email) || email.length > MAX.email) fieldErrors.email = "Please enter a valid email address.";
    if (isStudent && !phone) fieldErrors.phone = "Please enter your phone / WhatsApp number.";
    else if (phone && !PHONE_RE.test(phone)) fieldErrors.phone = "Please enter a valid phone number.";
    if (organization.length > MAX.organization) fieldErrors.organization = "This is too long.";
    if (promo && !PROMO_RE.test(promo)) fieldErrors.promo = "Please check the promo code (letters and numbers only).";
    if (type === "internship" && !INTERNSHIP_DURATIONS.includes(duration)) fieldErrors.duration = "Please choose a duration.";
    if (type === "internship" && !INTERNSHIP_TRACK_NAMES.includes(track)) fieldErrors.track = "Please choose a track.";
    if (type === "training" && !COURSES.includes(course)) fieldErrors.course = "Please choose a program.";
    if (messageRequired && message.length < 10) fieldErrors.message = "Please tell us a little more (at least 10 characters).";
    if (message.length > MAX.message) fieldErrors.message = `Please keep your message under ${MAX.message} characters.`;

    if (Object.keys(fieldErrors).length > 0) {
      setResult({ status: "error", message: "Please fix the highlighted fields.", fieldErrors });
      return;
    }

    if (!FORMSPREE_FORM_ID) {
      setResult({ status: "error", message: SEND_FAILED });
      return;
    }

    // Readable field names – these become the labels in the email Formspree sends you.
    const label = ENQUIRY_TYPES[type];
    const detail = type === "internship" ? ` – ${duration}, ${track}` : type === "training" ? ` – ${course}` : "";
    const payload = new FormData();
    payload.set("_subject", `[${label}] ${name}${detail}${promo ? ` · Promo ${promo}` : ""}`);
    payload.set("_gotcha", read(form, "_gotcha")); // honeypot: Formspree silently drops spam that fills it
    payload.set("Enquiry type", label);
    payload.set("Name", name);
    payload.set("email", email); // the field Formspree uses as the reply-to address
    payload.set("Phone / WhatsApp", phone || "—");
    payload.set(isStudent ? "College / Institution" : "Company / Organization", organization || "—");
    if (type === "internship") {
      payload.set("Internship duration", duration);
      payload.set("Track", track);
    }
    if (type === "training") payload.set("Program", course);
    payload.set("Promo code", promo || "—");
    payload.set("Message", message || "—");

    setPending(true);
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setResult({ status: "success" });
      } else {
        const body = (await response.json().catch(() => null)) as { errors?: { message?: string }[] } | null;
        const details = body?.errors?.map((e) => e.message).filter(Boolean).join(" ");
        console.error("Formspree error:", response.status, details);
        setResult({ status: "error", message: SEND_FAILED });
      }
    } catch {
      setResult({ status: "error", message: "Network error – please check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  if (result?.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-[#00BFFF] bg-[#111827] p-10 text-center">
        <p className="text-5xl">✅</p>
        <h2 className="mt-4 text-2xl font-bold">Thank you!</h2>
        <p className="mt-3 text-gray-400">
          We&apos;ve received your {ENQUIRY_TYPES[type].toLowerCase()} and will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-8 rounded-xl border border-[#00BFFF] px-6 py-3 transition hover:bg-[#00BFFF] hover:text-black"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldProps = (name: EnquiryField) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorText = (name: EnquiryField) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-red-400">
        {errors[name]}
      </p>
    ) : null;

  const select = (name: EnquiryField, label: string, placeholder: string, options: readonly string[]) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label} *
      </label>
      <select {...fieldProps(name)} required defaultValue="" className={inputClass}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {errorText(name)}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-6 rounded-2xl border border-gray-800 bg-[#111827] p-6 text-left md:p-10"
    >
      {/* Honeypot for spam bots – hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="_gotcha">Leave this empty</label>
        <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="type" className={labelClass}>
          I&apos;m interested in *
        </label>
        <select
          {...fieldProps("type")}
          value={type}
          onChange={(e) => {
            setType(e.target.value as EnquiryType);
            setResult(null);
          }}
          className={inputClass}
        >
          {Object.entries(ENQUIRY_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errorText("type")}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name *
          </label>
          <input {...fieldProps("name")} required maxLength={MAX.name} autoComplete="name" className={inputClass} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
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
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp{isStudent ? " *" : ""}
          </label>
          <input
            {...fieldProps("phone")}
            type="tel"
            required={isStudent}
            maxLength={MAX.phone}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="organization" className={labelClass}>
            {isStudent ? "College / Institution" : "Company / Organization"}
          </label>
          <input
            {...fieldProps("organization")}
            maxLength={MAX.organization}
            autoComplete="organization"
            className={inputClass}
          />
          {errorText("organization")}
        </div>
      </div>

      {type === "internship" && (
        <div className="grid gap-6 md:grid-cols-2">
          {select("duration", "Internship duration", "Select duration", INTERNSHIP_DURATIONS)}
          {select("track", "Track", "Select a track", INTERNSHIP_TRACK_NAMES)}
        </div>
      )}

      {type === "training" && select("course", "Program", "Select a program", COURSES)}

      <div className="md:w-1/2 md:pr-3">
        <label htmlFor="promo" className={labelClass}>
          Promo code (optional)
        </label>
        <input
          {...fieldProps("promo")}
          maxLength={MAX.promo}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="e.g. GTL20"
          className={`${inputClass} uppercase placeholder:normal-case`}
        />
        {errorText("promo")}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {type === "project"
            ? "Describe your project *"
            : type === "consultancy"
              ? "Tell us about your product or requirement *"
              : messageRequired
                ? "Message *"
                : "Anything you'd like us to know? (optional)"}
        </label>
        <textarea
          {...fieldProps("message")}
          rows={6}
          required={messageRequired}
          maxLength={MAX.message}
          placeholder={
            type === "project"
              ? "Mini or major project? Topic / idea, hardware, deadline…"
              : type === "consultancy"
                ? "What are you building? Platform, stage, timeline…"
                : isStudent
                  ? "Year of study, preferred batch timings, experience level…"
                  : "How can we help?"
          }
          className={inputClass}
        />
        {errorText("message")}
      </div>

      {result?.status === "error" && (
        <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {result.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#00BFFF] px-8 py-4 font-semibold text-black transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-60 disabled:hover:scale-100"
      >
        {pending
          ? "Sending…"
          : type === "internship"
            ? "Apply Now"
            : type === "training"
              ? "Register Now"
              : "Send Enquiry"}
      </button>
    </form>
  );
}
