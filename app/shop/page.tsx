import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBG from "@/components/ParticlesBG";
import { badge, outlineButton, primaryButton } from "@/components/ui";
import { PHONES, SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hardware Store – Launching Soon",
  description:
    "The GenovaaTech Labs hardware store is being upgraded and launching soon: dev boards, sensors, motors, components and kits for ECE, IoT and Embedded projects.",
  alternates: { canonical: "/shop" },
};

const CATEGORIES = [
  "Dev Boards",
  "Sensors",
  "Motors & Drivers",
  "Displays",
  "Wireless Modules",
  "Components",
  "Power & Batteries",
  "Tools & Kits",
];

const CYAN = "#00BFFF";

/** Delay helper for staggered CSS animations. */
const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/** Animated microchip: blinking pins, data flowing along circuit traces, pulsing core. */
function ChipAnimation() {
  const pinOffsets = [58, 75, 92, 109, 126, 143];
  // Circuit traces leaving the chip in every direction (viewBox 0 0 400 400, chip in the middle).
  const traces = [
    "M200 100 V40 H120",
    "M234 100 V60 H330",
    "M166 300 V350 H80",
    "M234 300 V340 H320",
    "M100 166 H40 V110",
    "M100 234 H50 V300",
    "M300 166 H360 V90",
    "M300 234 H350 V320",
  ];

  return (
    <div className="gtl-anim relative mx-auto h-72 w-72 md:h-96 md:w-96">
      {/* glow */}
      <div
        className="absolute inset-10 rounded-full bg-[#00BFFF]/30 blur-[70px]"
        style={{ animation: "gtl-pulse 3s ease-in-out infinite" }}
      />

      {/* slowly rotating dashed ring */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite]" aria-hidden="true">
        <circle cx="200" cy="200" r="190" fill="none" stroke={CYAN} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 10" />
      </svg>

      <svg viewBox="0 0 400 400" className="relative h-full w-full" aria-hidden="true">
        {/* traces: dim base + moving "data" dashes + end-point dots */}
        {traces.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke={CYAN} strokeOpacity="0.18" strokeWidth="2.5" />
            <path
              d={d}
              fill="none"
              stroke={CYAN}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="8 40"
              style={{ animation: "gtl-dash 1.6s linear infinite", ...delay(i * 0.2) }}
            />
          </g>
        ))}
        {[
          [120, 40],
          [330, 60],
          [80, 350],
          [320, 340],
          [40, 110],
          [50, 300],
          [360, 90],
          [350, 320],
        ].map(([cx, cy], i) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="5"
            fill={CYAN}
            style={{ animation: "gtl-blink 1.6s ease-in-out infinite", ...delay(i * 0.2) }}
          />
        ))}

        {/* chip (drawn in a 200×200 box, centred) */}
        <g transform="translate(100 100)">
          {pinOffsets.map((p, i) => (
            <g key={p} style={{ animation: "gtl-blink 2s ease-in-out infinite", ...delay(i * 0.15) }}>
              <rect x={p - 18} y="4" width="7" height="30" rx="3" fill={CYAN} />
              <rect x={p - 18} y="166" width="7" height="30" rx="3" fill={CYAN} />
              <rect x="4" y={p - 18} width="30" height="7" rx="3" fill={CYAN} />
              <rect x="166" y={p - 18} width="30" height="7" rx="3" fill={CYAN} />
            </g>
          ))}
          <rect x="30" y="30" width="140" height="140" rx="16" fill="#0E1A30" stroke={CYAN} strokeWidth="4" />
          <rect x="56" y="56" width="88" height="88" rx="10" fill="none" stroke={CYAN} strokeOpacity="0.5" strokeWidth="3" />
          <circle cx="48" cy="48" r="5" fill={CYAN} />
          <path
            d="M106 66 L78 106 H98 L91 134 L122 94 H101 Z"
            fill={CYAN}
            style={{
              animation: "gtl-pulse 1.8s ease-in-out infinite",
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          />
        </g>
      </svg>
    </div>
  );
}

export default function ShopPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0B1120] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(90deg,#00BFFF22_1px,transparent_1px),linear-gradient(#00BFFF22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <Navbar />

      <section className="relative isolate px-6 pb-24 pt-28 text-center md:pt-36">
        <ParticlesBG className="absolute inset-0 -z-10 h-full w-full" />

        <p className={badge}>
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[#00BFFF] align-middle" />
          Shop is upgrading
        </p>

        <ChipAnimation />

        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-6xl">
          Hardware Store
          <br />
          <span className="text-[#00BFFF]">Launching Soon</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          We&apos;re upgrading our shop to bring you everything for your ECE, IoT and Embedded
          projects, all in one place. Stay tuned!
        </p>

        {/* indeterminate "upgrading" progress bar */}
        <div className="gtl-anim mx-auto mt-10 max-w-md">
          <div className="h-2 overflow-hidden rounded-full bg-gray-800">
            <div
              className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#00BFFF] to-transparent"
              style={{ animation: "gtl-slide 1.8s ease-in-out infinite" }}
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gray-500">Upgrading in progress</p>
        </div>

        {/* what's coming */}
        <ul className="gtl-anim mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
          {CATEGORIES.map((category, i) => (
            <li
              key={category}
              className="rounded-full border border-gray-800 bg-[#111827] px-4 py-1.5 text-sm text-[#00BFFF]"
              style={{ animation: "gtl-float 3s ease-in-out infinite", ...delay(i * 0.25) }}
            >
              {category}
            </li>
          ))}
        </ul>

        {/* until launch: reach us directly */}
        <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-[#00BFFF]/30 bg-gradient-to-br from-[#00BFFF]/15 via-[#111827] to-[#111827] px-6 py-8">
          <h2 className="text-xl font-semibold">Need components right now?</h2>
          <p className="mt-2 text-sm text-gray-400">Message or call us and we&apos;ll help you out.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {SOCIAL_LINKS.whatsapp && (
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Us
              </a>
            )}
            {PHONES.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className={outlineButton}>
                <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
