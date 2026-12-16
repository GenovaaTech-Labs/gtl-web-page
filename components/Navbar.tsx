"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { FORMS, NAV_LINKS } from "@/lib/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();
  // On the home page highlight the section in view; on other pages, the link to that page.
  const active = pathname === "/" ? activeSection : (NAV_LINKS.find((link) => link.href === pathname)?.id ?? null);

  // Highlight the section currently in the middle of the screen (home page only).
  useEffect(() => {
    // "top" (the hero) is observed too, so scrolling back up clears the highlight.
    const sections = ["top", ...NAV_LINKS.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length <= 1) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id === "top" ? null : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const linkClass = (id: string) =>
    `transition hover:text-[#00BFFF] ${active === id ? "text-[#00BFFF]" : "text-gray-300"}`;

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-gray-800 bg-[#0B1120]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <Image src="/logo.png" alt="" width={48} height={40} preload className="h-10 w-auto" />
          <span className="text-xl font-bold text-[#00BFFF]">GenovaaTech Labs</span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 text-sm lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={linkClass(link.id)}
              aria-current={active === link.id ? (link.href.startsWith("/#") ? "true" : "page") : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={FORMS.training}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gold-gradient px-4 py-2 font-semibold text-[#1a1203] transition hover:brightness-110 hover:shadow-[0_0_20px_-4px_#f5c451]"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile button */}
        <button
          type="button"
          className="text-[#00BFFF] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="flex flex-col items-center gap-6 border-t border-gray-800 bg-[#0B1120] py-6 lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={linkClass(link.id)}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={FORMS.training}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gold-gradient px-6 py-2 font-semibold text-[#1a1203]"
            onClick={() => setMenuOpen(false)}
          >
            Apply Now
          </a>
        </div>
      )}
    </nav>
  );
}
