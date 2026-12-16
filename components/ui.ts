/** Shared Tailwind class strings so every section uses the same look. */

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 py-3 font-semibold text-[#04121f] shadow-[0_0_0_1px_#3b82f666] transition hover:brightness-110 hover:shadow-[0_0_28px_-4px_#3b82f6]";

export const outlineButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#00BFFF] px-7 py-3 font-semibold text-white transition hover:bg-[#00BFFF] hover:text-black";

/** The one card style used across the page: left-aligned, single hover effect (border glow). */
export const card =
  "rounded-xl border border-gray-800 bg-gradient-to-b from-[#131c2e] to-[#0f1626] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_36px_-14px_#3b82f6]";

export const badge =
  "inline-block rounded-full bg-[#00BFFF]/10 px-3 py-1 text-xs font-medium text-[#00BFFF] ring-1 ring-[#00BFFF]/20";

export const iconBox =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00BFFF]/20 to-electric/15 text-[#00BFFF] ring-1 ring-[#00BFFF]/20";

/** Same vertical rhythm for every section. */
export const section = "scroll-mt-20 px-6 py-20 md:py-28";
