export const SITE_URL = "https://www.genovaatechlabs.com";
export const SITE_NAME = "GenovaaTech Labs";
export const SITE_TITLE = "GenovaaTech Labs | Embedded Systems • IoT • Edge AI";
export const SITE_DESCRIPTION =
  "GenovaaTech Labs – Embedded Systems Development, IoT Solutions, Edge AI Products, and Engineering Training Programs.";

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

/** Google Forms – used until the /contact form's email backend is set up. */
export const FORMS = {
  project: "https://forms.gle/T26YRJUGvZbzGdyX8",
  services: "https://forms.gle/cPjsh5BADUWXDxhL8",
  training: "https://forms.gle/4CAXfvvgSEZoz46CA",
};

/**
 * Links shown in the navbar and footer (in order).
 * `id` matches a home-page section (used to highlight the section in view); pages use their own path.
 */
export const NAV_LINKS = [
  { id: "services", label: "Services", href: "/#services" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "training", label: "Training", href: "/#training" },
  { id: "shop", label: "Shop", href: "/shop" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
