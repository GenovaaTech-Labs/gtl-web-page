"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Mail, MessageCircle, Minus, Plus, Search, ShoppingCart, Trash2, X } from "lucide-react";
import Icon from "@/components/Icon";
import { badge, card, iconBox, outlineButton, primaryButton } from "@/components/ui";
import { CONTACT_EMAIL } from "@/lib/enquiry";
import { formatPrice, PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from "@/lib/products";
import { SOCIAL_LINKS } from "@/lib/site";

type Filter = "All" | ProductCategory;
/** product id → quantity */
type Order = Record<string, number>;

const STORAGE_KEY = "gtl-order";
const MAX_QTY = 99;
/** Products shown at first, and added each time "Show more" is pressed. */
const PAGE_SIZE = 24;

export default function ShopCatalog() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<Order>({});
  const [panelOpen, setPanelOpen] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Restore the visitor's order after a reload (best effort – storage can be unavailable).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Order;
      const valid = Object.fromEntries(
        Object.entries(saved).filter(
          ([id, qty]) => PRODUCTS.some((p) => p.id === id && p.inStock) && Number.isInteger(qty) && qty > 0,
        ),
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from storage after hydration
      setOrder(valid);
    } catch {
      /* ignore */
    }
  }, []);

  function updateOrder(next: Order) {
    setOrder(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function setQty(id: string, qty: number) {
    const next = { ...order };
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(qty, MAX_QTY);
    updateOrder(next);
    if (Object.keys(next).length === 0) setPanelOpen(false);
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!q || [p.name, p.desc, p.category, ...p.specs].some((text) => text.toLowerCase().includes(q))),
    );
  }, [filter, query]);
  const shown = visible.slice(0, limit);

  const items = PRODUCTS.filter((p) => order[p.id]).map((p) => ({ product: p, qty: order[p.id] }));
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + (item.product.price ?? 0) * item.qty, 0);
  const hasUnpriced = items.some((item) => item.product.price === null);

  const orderText = [
    "Hello GenovaaTech Labs, I'd like to order:",
    "",
    ...items.map(
      ({ product, qty }) =>
        `• ${product.name} × ${qty}${product.price !== null ? ` (${formatPrice(product.price * qty)})` : ""}`,
    ),
    "",
    total > 0 ? `Estimated total: ${formatPrice(total)}${hasUnpriced ? " + items priced on request" : ""}` : "",
    "",
    "Notes (component values, voltage, etc.):",
    "Name:",
    "Phone:",
    "Delivery address / pickup:",
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");

  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Hardware order enquiry")}&body=${encodeURIComponent(orderText)}`;
  const whatsappHref = SOCIAL_LINKS.whatsapp
    ? `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(orderText)}`
    : "";

  return (
    <>
      {/* ── Search + category filter ── */}
      <div className="mx-auto mb-10 max-w-6xl space-y-6">
        <div className="relative mx-auto max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder="Search boards, sensors, kits…"
            aria-label="Search hardware"
            className="w-full rounded-full border border-gray-700 bg-[#111827] py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 outline-none transition focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/30"
          />
        </div>

        <div role="group" aria-label="Filter hardware by category" className="flex flex-wrap justify-center gap-3">
          {(["All", ...PRODUCT_CATEGORIES] as Filter[]).map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(category);
                  setLimit(PAGE_SIZE);
                }}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active
                    ? "border-[#00BFFF] bg-[#00BFFF] font-semibold text-black"
                    : "border-gray-700 text-gray-300 hover:border-[#00BFFF] hover:text-[#00BFFF]"
                }`}
              >
                {category}
                <span className={active ? "ml-1.5 text-black/60" : "ml-1.5 text-gray-500"}>
                  {category === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === category).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Product grid ── */}
      {visible.length === 0 ? (
        <p className="text-center text-gray-400">No hardware matches your search.</p>
      ) : (
        <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((product) => {
            const qty = order[product.id] ?? 0;
            return (
              <li key={product.id} className={`${card} flex flex-col`}>
                <div className="flex items-start justify-between gap-4">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={96}
                      height={96}
                      className="h-20 w-20 rounded-lg bg-white/5 object-contain"
                    />
                  ) : (
                    <div className={iconBox}>
                      <Icon name={product.icon} className="h-5 w-5" />
                    </div>
                  )}
                  <span className={badge}>{product.category}</span>
                </div>

                <h3 className="mt-5 text-lg font-semibold">{product.name}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{product.desc}</p>

                <ul className="mt-4 space-y-1.5 text-sm text-gray-400">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex gap-2">
                      <span className="text-[#00BFFF]" aria-hidden="true">
                        ▸
                      </span>
                      {spec}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <div>
                    <p className={product.price === null ? "text-sm font-medium text-gray-300" : "text-xl font-bold text-[#00BFFF]"}>
                      {formatPrice(product.price)}
                    </p>
                    <p className={`mt-1 text-xs ${product.inStock ? "text-emerald-400" : "text-red-400"}`}>
                      {product.inStock ? "In stock" : "Out of stock"}
                    </p>
                  </div>

                  {!product.inStock ? (
                    <span className="rounded-xl border border-gray-700 px-4 py-2 text-sm text-gray-500">Unavailable</span>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => setQty(product.id, 1)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#00BFFF] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#33CCFF]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" /> Add
                    </button>
                  ) : (
                    <QtyStepper name={product.name} qty={qty} onChange={(n) => setQty(product.id, n)} />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {visible.length > shown.length && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setLimit(limit + PAGE_SIZE)} className={outlineButton}>
            Show more ({visible.length - shown.length} left)
          </button>
        </div>
      )}

      <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-6 text-gray-400">
        Need something not listed, bulk quantities for a lab, or a custom kit? Email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#00BFFF] hover:underline">
          {CONTACT_EMAIL}
        </a>{" "}
        and we&apos;ll source it for you.
      </p>

      {/* ── Order bar + panel ── */}
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#00BFFF]/40 bg-[#0B1120]/95 backdrop-blur-md">
          {panelOpen && (
            <div id="order-panel" className="mx-auto max-h-[60vh] max-w-3xl overflow-y-auto px-6 pt-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Your order</h2>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close order"
                  className="text-gray-400 transition hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-4 divide-y divide-gray-800">
                {items.map(({ product, qty }) => (
                  <li key={product.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-400">
                        {product.price === null ? "Price on request" : `${formatPrice(product.price)} each`}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <QtyStepper name={product.name} qty={qty} onChange={(n) => setQty(product.id, n)} />
                      <button
                        type="button"
                        onClick={() => setQty(product.id, 0)}
                        aria-label={`Remove ${product.name}`}
                        className="text-gray-500 transition hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm leading-6 text-gray-400">
                Send your order and we&apos;ll confirm availability, final price and delivery / pickup details
                with you before payment.
              </p>
            </div>
          )}

          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <button
              type="button"
              onClick={() => setPanelOpen(!panelOpen)}
              aria-expanded={panelOpen}
              aria-controls="order-panel"
              className="flex items-center gap-3 text-left"
            >
              <span className="relative">
                <ShoppingCart className="h-6 w-6 text-[#00BFFF]" aria-hidden="true" />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#00BFFF] px-1 text-xs font-bold text-black">
                  {count}
                </span>
              </span>
              <span>
                <span className="block text-sm font-semibold">
                  {total > 0 ? `${formatPrice(total)}${hasUnpriced ? " +" : ""}` : `${count} item${count > 1 ? "s" : ""}`}
                </span>
                <span className="block text-xs text-gray-400 underline-offset-2 hover:underline">
                  {panelOpen ? "Hide order" : "View order"}
                </span>
              </span>
            </button>

            <div className="flex flex-wrap gap-3">
              {whatsappHref && (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${outlineButton} !px-5 !py-2.5 text-sm`}>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              )}
              <a href={mailHref} className={`${primaryButton} !px-5 !py-2.5 text-sm`}>
                <Mail className="h-4 w-4" aria-hidden="true" /> Send Order
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Keep the last row of products clear of the fixed order bar */}
      {count > 0 && <div aria-hidden="true" className="h-24" />}
    </>
  );
}

function QtyStepper({ name, qty, onChange }: { name: string; qty: number; onChange: (qty: number) => void }) {
  const button =
    "flex h-8 w-8 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-[#00BFFF] hover:text-[#00BFFF] disabled:opacity-40";
  return (
    <div className="flex items-center gap-2" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={`Decrease ${name}`} className={button}>
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= MAX_QTY}
        aria-label={`Increase ${name}`}
        className={button}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
