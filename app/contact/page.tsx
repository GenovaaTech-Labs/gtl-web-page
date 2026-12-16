import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import { CONTACT_EMAIL, isEnquiryType } from "@/lib/enquiry";
import { PHONES, SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply & Contact",
  description:
    "Apply for a 3 or 6-month online internship with verified certificate, request a mini / major or AI project, or contact GenovaaTech Labs for embedded R&D and consultancy.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const initialType = isEnquiryType(type) ? type : "internship";

  return (
    <main className="relative min-h-screen bg-[#0B1120] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(90deg,#00BFFF22_1px,transparent_1px),linear-gradient(#00BFFF22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <Navbar />

      <section className="relative px-6 pb-24 pt-32 md:pt-40">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold md:text-5xl">
              Let&apos;s Build Something <span className="text-premium">Together</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Apply for an internship, request a project, or tell us about your product – we&apos;ll get
              back to you shortly.
            </p>
          </div>

          <EnquiryForm initialType={initialType} />

          <p className="mt-10 text-center leading-7 text-gray-400">
            Prefer to talk?{" "}
            {SOCIAL_LINKS.whatsapp && (
              <>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[#00BFFF] hover:underline">
                  WhatsApp us
                </a>
                {", "}
              </>
            )}
            call{" "}
            {PHONES.map((phone, i) => (
              <span key={phone}>
                {i > 0 && " / "}
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-[#00BFFF] hover:underline">
                  {phone}
                </a>
              </span>
            ))}
            , or email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-[#00BFFF] hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
