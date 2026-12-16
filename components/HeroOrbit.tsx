import Image from "next/image";
import Icon, { type IconName } from "@/components/Icon";

/** The four things we do – shown as badges orbiting the logo. Order = clockwise from the top. */
const ORBIT_ITEMS: { label: string; icon: IconName; position: string }[] = [
  { label: "R&D", icon: "flask", position: "left-1/2 top-0" },
  { label: "Consultancy", icon: "messages", position: "left-full top-1/2" },
  { label: "Internships", icon: "graduation", position: "left-1/2 top-full" },
  { label: "AI Projects", icon: "bot", position: "left-0 top-1/2" },
];

/** One full orbit takes this long. Badges counter-rotate at the same speed so they stay upright. */
const ORBIT = "animate-[spin_40s_linear_infinite]";
const COUNTER = "animate-[spin_40s_linear_infinite_reverse]";

/**
 * Hero graphic: glowing logo with the four services slowly orbiting it.
 * Pure CSS animation (server component); stops for visitors who prefer reduced motion (.gtl-anim).
 */
export default function HeroOrbit() {
  return (
    <div className="gtl-anim relative mx-auto h-64 w-64 sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]">
      {/* soft glow */}
      <div
        className="absolute inset-12 rounded-full bg-gradient-to-br from-[#00BFFF]/40 via-electric/30 to-accent/30 blur-[70px]"
        style={{ animation: "gtl-pulse 4s ease-in-out infinite" }}
      />

      {/* inner decorative ring, turning the other way */}
      <div className="absolute inset-[22%] animate-[spin_28s_linear_infinite_reverse] rounded-full border border-dashed border-accent/30">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_#818cf8]" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#00BFFF]" />
      </div>

      {/* logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src="/logo.png"
          alt="GenovaaTech Labs logo"
          width={512}
          height={427}
          preload
          sizes="(min-width: 1024px) 176px, 112px"
          className="relative w-28 drop-shadow-[0_0_25px_#00BFFF] lg:w-44"
        />
      </div>

      {/* outer orbit ring + badges */}
      <div className={`absolute inset-[6%] rounded-full border border-[#00BFFF]/25 ${ORBIT}`}>
        {/* faint gradient arc to give the ring some depth */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00BFFF]/60 border-r-electric/30" />

        {ORBIT_ITEMS.map((item) => (
          <div key={item.label} className={`absolute ${item.position} -translate-x-1/2 -translate-y-1/2`}>
            <div className={COUNTER}>
              <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#00BFFF]/40 bg-[#0E1526]/90 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_24px_-6px_#00BFFF] backdrop-blur-sm lg:px-4 lg:py-2 lg:text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#00BFFF] to-electric text-[#04121f] lg:h-7 lg:w-7">
                  <Icon name={item.icon} className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                </span>
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
