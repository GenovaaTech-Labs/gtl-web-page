export const SITE_URL = "https://www.genovaatechlabs.com";
export const SITE_NAME = "GenovaaTech Labs";
export const SITE_TITLE = "GenovaaTech Labs | Embedded R&D, Consultancy & Internships";
export const SITE_DESCRIPTION =
  "GenovaaTech Labs – Embedded R&D and consultancy for companies, online internships with verified certificates, and mini & major projects including AI for students.";

/**
 * Social / contact links shown in the footer. Leave a value as "" to hide it.
 * e.g. linkedin: "https://www.linkedin.com/company/your-page"
 *      whatsapp: "https://wa.me/91XXXXXXXXXX"  (country code + number, no + or spaces)
 */
export const SOCIAL_LINKS: Record<"linkedin" | "instagram" | "youtube" | "whatsapp", string> = {
  linkedin: "",
  instagram: "",
  youtube: "",
  // Also receives Shop orders sent via the WhatsApp button.
  whatsapp: "https://wa.me/919963193241",
};

/** Phone numbers shown in the footer (leave the list empty to hide them). */
export const PHONES: string[] = ["+91 99631 93241", "+91 89859 44104"];

/** Optional – shown in the footer when filled in. */
export const ADDRESS: string = "";

/** Where the "Apply" / "Start a Project" / "Consultation" buttons go: the /contact form (sent via Formspree). */
export const FORMS = {
  project: "/contact?type=project",
  consultancy: "/contact?type=consultancy",
  internship: "/contact?type=internship",
};

/**
 * Links shown in the navbar and footer (in order).
 * `id` matches a home-page section (used to highlight the section in view); pages use their own path.
 */
export const NAV_LINKS = [
  { id: "rnd", label: "R&D", href: "/#rnd" },
  { id: "consultancy", label: "Consultancy", href: "/#consultancy" },
  { id: "internships", label: "Internships", href: "/#internships" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "reviews", label: "Reviews", href: "/#reviews" },
  { id: "shop", label: "Shop", href: "/shop" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
