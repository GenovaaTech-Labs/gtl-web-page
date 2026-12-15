import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ShopCatalog from "@/components/ShopCatalog";
import { MIN_ORDER_QTY } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop Hardware",
  description:
    "Buy development boards, sensors, modules and learning kits for Embedded Systems, IoT and Edge AI projects from GenovaaTech Labs.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="relative min-h-screen bg-[#0B1120] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(90deg,#00BFFF22_1px,transparent_1px),linear-gradient(#00BFFF22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <Navbar />

      <section className="relative px-6 pb-24 pt-32 md:pt-40">
        <SectionHeader eyebrow="Shop" title="Hardware Store">
          Development boards, sensors, modules and ready-made kits — the same hardware we use in our
          projects and training labs. Add items to your order and send it to us; we&apos;ll confirm
          availability and delivery. Minimum order: {MIN_ORDER_QTY} items.
        </SectionHeader>

        <ShopCatalog />
      </section>

      <Footer />
    </main>
  );
}
