import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Optional subtitle paragraph. */
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h2>
      <div aria-hidden="true" className="mx-auto mt-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-[#00BFFF] via-electric to-accent" />
      {children && <p className="mt-4 leading-7 text-gray-400">{children}</p>}
    </div>
  );
}
