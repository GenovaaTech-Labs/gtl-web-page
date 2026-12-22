import { ArrowRight, Check, ChevronDown, Mail, MessageCircle, Phone, Quote } from "lucide-react";
import HeroOrbit from "@/components/HeroOrbit";
import ParticlesBG from "@/components/ParticlesBG";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Icon from "@/components/Icon";
import ProjectsGrid from "@/components/ProjectsGrid";
import ReviewForm from "@/components/ReviewForm";
import { getPublishedReviews, reviewsEnabled } from "@/lib/reviews-store";
import SectionHeader from "@/components/SectionHeader";
import { badge, card, iconBox, outlineButton, primaryButton, section } from "@/components/ui";
import {
  AI_PROJECT_IDEAS,
  AUDIENCES,
  CONSULTANCY,
  ENGAGEMENT_MODELS,
  FAQ,
  INTERNSHIP_PLANS,
  INTERNSHIP_STEPS,
  INTERNSHIP_TRACKS,
  PROCESS,
  PROJECT_INCLUDES,
  PROJECT_TYPES,
  REVIEWS,
  RND,
  STATS,
  TECH_STACK,
  TRAINING,
  WHY_US,
} from "@/lib/content";
import { CONTACT_EMAIL } from "@/lib/enquiry";
import { FORMS, PHONES, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

const COURSES = TRAINING.filter((program) => program.kind === "course");

/** Stagger cards within a row only, so later rows don't wait to appear. */
const stagger = (index: number, perRow: number) => (index % perRow) * 0.08;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: CONTACT_EMAIL,
  telephone: PHONES[0],
  description: SITE_DESCRIPTION,
  knowsAbout: ["Embedded Systems", "IoT", "Edge AI", "RTOS", "FPGA", "Embedded Linux"],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** Small cyan tick list used in several cards. */
function TickList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 text-sm text-gray-300 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function Home() {
  const allReviews = [
    ...REVIEWS,
    ...(await getPublishedReviews()).map((r) => ({
      name: r.name,
      project: r.project,
      text: r.text,
      highlights: [] as string[],
    })),
  ];

  return (
    <main className="relative overflow-hidden bg-[#0B1120] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, faqJsonLd]) }}
      />

      {/* Faint circuit grid behind the whole page */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(90deg,#00BFFF22_1px,transparent_1px),linear-gradient(#00BFFF22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <Navbar />

      {/* ───────────── HERO ───────────── */}
      <section id="top" className="relative isolate px-6 pb-20 pt-32 md:pb-24 md:pt-40">
        <ParticlesBG className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute left-1/2 top-1/3 -z-10 h-[500px] w-[500px] max-w-full -translate-x-1/2 rounded-full bg-[#00BFFF]/15 blur-[150px] lg:left-3/4" />
        <div className="absolute bottom-0 left-0 -z-10 h-[360px] w-[360px] max-w-full rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute right-0 top-10 -z-10 h-[300px] w-[300px] max-w-full rounded-full bg-electric/10 blur-[130px]" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-center lg:text-left">
            <p className={badge}>Embedded R&amp;D • Consultancy • Internships • AI Projects</p>

            <Reveal
              as="h1"
              immediate
              y={-30}
              className="mt-6 text-4xl font-bold leading-tight md:text-6xl"
            >
              Embedded R&amp;D, Consultancy &amp;{" "}
              <span className="text-premium">Industry Internships</span>
            </Reveal>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-400 lg:mx-0">
              We build embedded, IoT and AI products for companies, and train the next generation of
              engineers through real projects and certified online internships.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a href={FORMS.project} className={primaryButton}>
                Start a Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={FORMS.internship} className={outlineButton}>
                Apply for Internship
              </a>
            </div>

            <dl className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-gray-800 pt-8 lg:mx-0">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="text-xs text-gray-400 md:text-sm">{stat.label}</dt>
                  <dd className="order-first text-2xl font-bold text-premium md:text-3xl">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto -order-1 lg:order-none">
            <HeroOrbit />
          </div>
        </div>
      </section>

      {/* ───────────── WHO WE WORK WITH ───────────── */}
      <section className="relative px-6 pb-20 md:pb-28" aria-label="Who we work with">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {AUDIENCES.map((audience, i) => (
            <Reveal
              key={audience.eyebrow}
              delay={stagger(i, 2)}
              className={`${card} flex flex-col !p-8 md:!p-10 ${i === 1 ? "border-accent/40" : "border-[#00BFFF]/40"}`}
            >
              <div className="flex items-center gap-4">
                <div className={iconBox}>
                  <Icon name={audience.icon} className="h-5 w-5" />
                </div>
                <p className={`text-sm font-semibold uppercase tracking-widest ${i === 1 ? "text-accent" : "text-[#00BFFF]"}`}>
                  {audience.eyebrow}
                </p>
              </div>
              <h2 className="mt-6 text-2xl font-bold md:text-3xl">{audience.title}</h2>
              <TickList items={audience.points} className="mt-6 text-base" />
              <a
                href={audience.cta.href}
                className="mt-8 inline-flex items-center gap-2 self-start font-semibold text-[#00BFFF] transition hover:gap-3"
              >
                {audience.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── R&D ───────────── */}
      <section id="rnd" className={`relative bg-[#0E1526] ${section}`}>
        <SectionHeader eyebrow="Embedded R&D" title="Research & Product Development">
          From concept to production-ready hardware – our R&amp;D team designs, builds and validates
          embedded, IoT and Edge AI products for startups and businesses.
        </SectionHeader>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RND.map((item, i) => (
            <Reveal key={item.title} delay={stagger(i, 3)} className={`${card} flex gap-4 sm:block`}>
              <div className={iconBox}>
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold sm:mt-5">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Engineering process as a compact timeline */}
        <div className="mx-auto mt-20 max-w-6xl">
          <h3 className="text-center text-2xl font-bold">How We Build</h3>
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-gradient-to-r from-[#00BFFF]/40 via-electric/60 to-accent/60 md:block"
            />
            <ol className="relative grid gap-8 md:grid-cols-4">
              {PROCESS.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 md:block md:text-center">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent bg-[#0B1120] text-sm font-bold text-accent shadow-[0_0_18px_-4px_#3b82f6] md:mx-auto">
                    0{i + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold md:mt-4">{step.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-gray-400 md:mt-2">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">Technologies we work with</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <li key={tech} className="rounded-full border border-gray-800 bg-[#111827] px-4 py-1.5 text-sm text-[#00BFFF]">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 text-center">
          <a href={FORMS.project} className={primaryButton}>
            Discuss Your Product <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ───────────── CONSULTANCY ───────────── */}
      <section id="consultancy" className={`relative ${section}`}>
        <SectionHeader eyebrow="Consultancy" title="Expert Embedded Consultancy">
          Get experienced embedded engineers on your side – to review, guide or rescue your product,
          without hiring a full-time team.
        </SectionHeader>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CONSULTANCY.map((item, i) => (
            <Reveal key={item.title} delay={stagger(i, 3)} className={`${card} flex gap-4 sm:block`}>
              <div className={iconBox}>
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold sm:mt-5">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-4xl flex-col items-center gap-6 rounded-2xl border border-gray-800 bg-[#111827] px-6 py-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Flexible engagement</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
              {ENGAGEMENT_MODELS.map((model) => (
                <li key={model} className={badge}>
                  {model}
                </li>
              ))}
            </ul>
          </div>
          <a href={FORMS.consultancy} className={`${primaryButton} shrink-0`}>
            Book a Consultation
          </a>
        </div>
      </section>

      {/* ───────────── INTERNSHIPS ───────────── */}
      <section id="internships" className={`relative bg-[#0E1526] ${section}`}>
        <SectionHeader eyebrow="Internships" title="Online Internships with Verified Certificate">
          Industry-oriented, mentor-led online internships for engineering students. Learn by doing,
          build a real project, and earn a verified internship certificate.
        </SectionHeader>

        {/* Plans */}
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {INTERNSHIP_PLANS.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={stagger(i, 2)}
              className={`relative flex flex-col rounded-2xl border p-8 text-left ${
                plan.highlight
                  ? "border-accent/60 bg-gradient-to-br from-accent/15 via-[#111827] to-[#111827] shadow-[0_0_50px_-20px_#3b82f6]"
                  : "border-[#00BFFF]/40 bg-gradient-to-br from-[#00BFFF]/10 via-[#111827] to-[#111827]"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-brand-gradient px-3 py-1 text-xs font-bold text-[#04121f]">
                  Recommended
                </span>
              )}
              <div className="flex items-center gap-3">
                <Icon name="calendar" className={`h-5 w-5 ${plan.highlight ? "text-accent" : "text-[#00BFFF]"}`} />
                <p className={`text-3xl font-bold ${plan.highlight ? "text-accent" : "text-[#00BFFF]"}`}>{plan.duration}</p>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 text-sm text-gray-400">{plan.tagline}</p>
              <TickList items={plan.features} className="mt-6" />
              <div className="mt-auto pt-8">
                <a
                  href={FORMS.internship}
                  className={`${plan.highlight ? primaryButton : outlineButton} w-full`}
                >
                  Apply for {plan.duration}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-6 flex max-w-5xl items-center justify-center gap-2 text-center text-sm text-gray-400">
          <Icon name="laptop" className="h-4 w-4 text-[#00BFFF]" />
          100% online · Paid program · Verified certificate on completion
        </p>

        {/* Tracks */}
        <div className="mx-auto mt-20 max-w-6xl">
          <h3 className="text-center text-2xl font-bold">Choose Your Track</h3>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTERNSHIP_TRACKS.map((track) => (
              <li key={track.title} className={`${card} flex items-center gap-4 !p-5`}>
                <div className={iconBox}>
                  <Icon name={track.icon} className="h-5 w-5" />
                </div>
                <span className="font-semibold">{track.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How it works */}
        <div className="mx-auto mt-20 max-w-6xl">
          <h3 className="text-center text-2xl font-bold">How It Works</h3>
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-5 hidden h-px bg-gradient-to-r from-[#00BFFF]/40 via-electric/60 to-accent/60 md:block"
            />
            <ol className="relative grid gap-8 md:grid-cols-5">
              {INTERNSHIP_STEPS.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 md:block md:text-center">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent bg-[#0B1120] text-sm font-bold text-accent shadow-[0_0_18px_-4px_#3b82f6] md:mx-auto">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold md:mt-4">{step.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-gray-400 md:mt-2">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Short courses (formerly Training Programs) */}
        <div id="training" className="mx-auto mt-20 max-w-4xl scroll-mt-24 rounded-2xl border border-gray-800 bg-[#111827] px-6 py-8 text-center">
          <h3 className="text-xl font-semibold">Prefer a short course?</h3>
          <p className="mt-2 text-sm text-gray-400">
            Hands-on training programs you can take on their own or alongside your internship.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {COURSES.map((course) => (
              <li key={course.title} className="rounded-full border border-gray-700 px-4 py-1.5 text-sm text-gray-200">
                {course.title}
                <span className="ml-2 text-xs text-gray-500">{course.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 text-center">
          <a href={FORMS.internship} className={primaryButton}>
            Apply for Internship <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ───────────── PROJECTS ───────────── */}
      <section id="projects" className={`relative ${section}`}>
        <SectionHeader eyebrow="Student Projects" title="Mini & Major Projects – including AI">
          Guided academic projects that actually work – from idea and hardware to code, report and
          final demo.
        </SectionHeader>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {PROJECT_TYPES.map((type, i) => (
            <Reveal key={type.title} delay={stagger(i, 3)} className={`${card} flex flex-col`}>
              <div className={iconBox}>
                <Icon name={type.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{type.title}</h3>
              <span className={`${badge} mt-2 self-start`}>{type.for}</span>
              <TickList items={type.points} className="mt-5" />
            </Reveal>
          ))}

          {/* AI projects – highlighted */}
          <Reveal
            delay={stagger(2, 3)}
            className="flex flex-col rounded-xl border border-accent/50 bg-gradient-to-br from-accent/15 via-[#111827] to-electric/10 p-6 text-left shadow-[0_0_40px_-18px_#3b82f6]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent ring-1 ring-accent/30">
              <Icon name="bot" className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold">
              <span className="text-premium">AI Projects</span>
            </h3>
            <p className="mt-2 text-sm text-gray-400">Popular AI & Edge AI project ideas:</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {AI_PROJECT_IDEAS.map((idea) => (
                <li key={idea} className="rounded-full bg-[#0B1120]/70 px-3 py-1 text-xs text-gray-200 ring-1 ring-accent/25">
                  {idea}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* What's included */}
        <div className="mx-auto mt-10 max-w-6xl rounded-2xl border border-gray-800 bg-[#111827] px-6 py-6">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-accent">Every project includes</p>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PROJECT_INCLUDES.map((item) => (
              <li key={item.label} className="flex flex-col items-center gap-2 text-center text-sm text-gray-300">
                <Icon name={item.icon} className="h-6 w-6 text-[#00BFFF]" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Portfolio */}
        <h3 className="mb-8 mt-20 text-center text-2xl font-bold">Projects We&apos;ve Built &amp; Mentored</h3>
        <ProjectsGrid />

        <div className="mt-12 text-center">
          <a href={FORMS.project} className={primaryButton}>
            Request a Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ───────────── REVIEWS ───────────── */}
      <section id="reviews" className={`relative bg-[#0E1526] ${section}`}>
        <SectionHeader eyebrow="Client Reviews" title="What Our Clients Say">
          Real feedback from the people we have built projects with.
        </SectionHeader>

        <div className={`mx-auto grid gap-6 ${allReviews.length > 1 ? "max-w-6xl md:grid-cols-2" : "max-w-3xl"}`}>
          {allReviews.map((review, i) => (
            <Reveal
              key={`${review.name}-${i}`}
              delay={stagger(i, 2)}
              className="relative flex flex-col rounded-2xl border border-accent/40 bg-gradient-to-br from-[#00BFFF]/10 via-[#111827] to-accent/10 p-8 text-left shadow-[0_0_50px_-24px_#3b82f6] md:p-10"
            >
              <Quote className="h-10 w-10 text-[#00BFFF]" aria-hidden="true" />
              <blockquote className="mt-5 text-lg leading-8 text-gray-200">{review.text}</blockquote>
              {review.highlights.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {review.highlights.map((highlight) => (
                    <li key={highlight} className={`${badge} inline-flex items-center gap-1.5`}>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> {highlight}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex-1 min-h-8" aria-hidden="true" />
              <div className="flex items-center gap-4 border-t border-gray-800 pt-6">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-lg font-bold text-[#04121f]"
                >
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  {review.project && <p className="text-sm text-[#00BFFF]">Project: {review.project}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {reviewsEnabled && (
          <Reveal className="mx-auto mt-12 max-w-3xl">
            <ReviewForm />
          </Reveal>
        )}
      </section>

      {/* ───────────── WHY US ───────────── */}
      <section id="about" className={`relative ${section}`}>
        <SectionHeader eyebrow="About Us" title="Why GenovaaTech Labs">
          GenovaaTech Labs is a deep-tech engineering company focused on Embedded Systems, IoT and
          Edge AI. The same team that builds products for our clients mentors our interns – so you
          learn how real engineering is done.
        </SectionHeader>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => (
            <Reveal key={item.title} delay={stagger(i, 4)} className={`${card} flex gap-4 sm:block`}>
              <div className={iconBox}>
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold sm:mt-5">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className={`relative bg-[#0E1526] ${section}`}>
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-gray-800 bg-[#111827] px-6 py-4 open:border-accent/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────────── CONTACT CTA ───────────── */}
      <section id="contact" className={`relative ${section}`}>
        <div className="mx-auto max-w-4xl rounded-2xl border border-accent/30 bg-gradient-to-br from-[#00BFFF]/15 via-[#111827] to-accent/10 px-6 py-12 text-center shadow-[0_0_60px_-24px_#3b82f6] md:px-14 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let&apos;s Build Something <span className="text-premium">Together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
            Have a product idea, need expert consultancy, or want to join an internship? Reach out –
            we usually reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={FORMS.project} className={primaryButton}>
              Start a Project
            </a>
            <a href={FORMS.internship} className={outlineButton}>
              Apply for Internship
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
            {SOCIAL_LINKS.whatsapp && (
              <li>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#00BFFF] hover:underline">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp us
                </a>
              </li>
            )}
            {PHONES.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-[#00BFFF] hover:underline">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 break-all text-[#00BFFF] hover:underline">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}
