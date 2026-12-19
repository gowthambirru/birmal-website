"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "framer-motion";
import { origin } from "@/lib/seo";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowRight, Mail, Droplet, Check } from "lucide-react";

export function PackSelectorShowcase({
  tradeHref = "/products/#pack-comparison",
}: {
  tradeHref?: string;
} = {}) {
  const products = BRAND_CONFIG.products;
  const pathname = usePathname();
  const onProductsPage = pathname?.replace(/\/$/, "") === "/products";
  const [selectedId, setSelectedId] = useState<string>("1l");
  useEffect(() => {
    if (!onProductsPage) return;
    const readSize = () => {
      const pack = new URLSearchParams(window.location.search).get("size");
      setSelectedId(products.find((item) => item.id === pack)?.id ?? "1l");
    };
    readSize();
    window.addEventListener("popstate", readSize);
    return () => window.removeEventListener("popstate", readSize);
  }, [onProductsPage, products]);

  function selectSize(id: string) {
    setSelectedId(id);
    if (!onProductsPage) return;
    const url = new URL(window.location.href);
    url.searchParams.set("size", id);
    window.history.replaceState(null, "", url);
  }

  const current = products.find((p) => p.id === selectedId) || products[2];

  const mailPackUrl = `mailto:${BRAND_CONFIG.contacts.corporateEmail}?subject=BIRMAL%20order%20enquiry&body=${encodeURIComponent(
    `Hello, I would like to order ${current.name} (MRP ₹${current.mrp}).`,
  )}`;

  return (
    <section id="packs" className="bg-brand-canvas py-16 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
            Choose Your Pack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
            Four Sizes for Homes &amp; Businesses
          </h2>
          <p className="text-sm sm:text-base text-brand-pine-muted">
            Select a bottle size below to compare finished solution yields and GST-inclusive MRPs.
          </p>
        </div>

        {/* Interactive Radix Pack Switcher */}
        <Tabs.Root value={selectedId} onValueChange={selectSize} className="space-y-8">
          <Tabs.List
            aria-label="BIRMAL Bottle Sizes"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {products.map((pack) => {
              const isSelected = pack.id === selectedId;
              return (
                <Tabs.Trigger
                  key={pack.id}
                  value={pack.id}
                  className={`relative px-5 sm:px-6 min-h-[46px] rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 border inline-flex items-center gap-2 ${
                    isSelected
                      ? "bg-brand-pine text-white border-brand-pine shadow-soft"
                      : "bg-white text-brand-pine border-brand-border hover:border-brand-emerald/40 hover:bg-brand-sage/40"
                  }`}
                >
                  <span>{pack.volume}</span>
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? "text-emerald-300" : "text-brand-emerald"
                    }`}
                  >
                    ₹{pack.mrp}
                  </span>
                  {pack.isBestseller && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-crimson text-white text-[10px] font-extrabold uppercase tracking-wider leading-none">
                      Popular
                    </span>
                  )}
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          {/* Animated Product Stage */}
          <div className="bg-white rounded-[32px] border border-brand-border shadow-soft-lg p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Bottle Stage */}
              <div className="lg:col-span-5 relative flex items-center justify-center min-h-[290px] sm:min-h-[360px] rounded-3xl bg-gradient-to-b from-brand-sage/45 to-brand-sand/55 border border-brand-border/80 p-6 overflow-hidden">
                {/* Soft Pedestal Shadow */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 w-40 h-5 rounded-full bg-brand-pine/15 blur-md"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <Image
                      src={current.cutoutImage}
                      alt={current.name}
                      width={420}
                      height={900}
                      sizes="(max-width: 768px) 220px, 260px"
                      className="h-64 sm:h-80 w-auto object-contain drop-shadow-[0_18px_24px_rgba(15,58,38,0.18)]"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-4 left-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
                      current.isBestseller
                        ? "bg-brand-crimson text-white"
                        : "bg-white text-brand-pine border border-brand-border"
                    }`}
                  >
                    {current.badge}
                  </span>
                </div>
              </div>

              {/* Right Pack Specs */}
              <div className="lg:col-span-7 space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-emerald">
                        {current.bestFor}
                      </p>
                      <h3 className="font-display text-2xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
                        {current.name}
                      </h3>
                      <p className="text-sm sm:text-base text-brand-pine-muted leading-relaxed">
                        {current.description}
                      </p>
                    </div>

                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-3 gap-3 sm:gap-4">
                      <div className="rounded-2xl bg-brand-canvas border border-brand-border p-3.5 sm:p-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-pine-muted block">
                          MRP (GST Incl.)
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-brand-pine tabular-nums mt-1 block">
                          ₹{current.mrp}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-brand-canvas border border-brand-border p-3.5 sm:p-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-pine-muted block">
                          5L Buckets
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-brand-emerald tabular-nums mt-1 block">
                          ~{current.bucketsCount}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-brand-canvas border border-brand-border p-3.5 sm:p-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-pine-muted block">
                          Total Solution
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-brand-pine tabular-nums mt-1 block">
                          {current.solutionLitres}L+
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-brand-pine-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Droplet className="w-4 h-4 text-brand-emerald" />2 caps (15 ml) per 5L
                        water
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-brand-emerald" />
                        Neutral pH 7.0 • Safe on Marble &amp; Granite
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                      <a
                        href={mailPackUrl}
                        className="btn-interactive inline-flex items-center justify-center gap-2 px-7 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill hover:shadow-pill-hover"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Enquire about {current.volume}</span>
                      </a>
                      <Link
                        href={tradeHref}
                        className="btn-interactive inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full bg-brand-sand hover:bg-brand-sage text-brand-pine border border-brand-border text-xs font-bold uppercase tracking-wider"
                      >
                        <span>Compare All Pack Sizes</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(current.name + " " + origin + "/products/?size=" + current.id + "#packs")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-bold text-brand-pine underline underline-offset-4"
                >
                  Share this pack on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
