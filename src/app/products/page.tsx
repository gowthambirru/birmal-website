"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { PackSelectorShowcase } from "@/components/PackSelectorShowcase";
import { HowToUseAndCalculator } from "@/components/HowToUseAndCalculator";
import { Coins, Layers, ShieldCheck, Sparkles, Check, ArrowRight, FileText } from "lucide-react";

const TAB_ICONS = {
  Coins,
  Layers,
  ShieldCheck,
  Sparkles,
} as const;

export default function ProductsPage() {
  const [activeTabId, setActiveTabId] = useState<string>(BRAND_CONFIG.benefitTabs[0].id);
  const currentTab =
    BRAND_CONFIG.benefitTabs.find((t) => t.id === activeTabId) || BRAND_CONFIG.benefitTabs[0];

  const pdfUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/catalogue/birmal-product-catalogue-2026.pdf`;

  return (
    <div className="w-full bg-brand-canvas pb-12">
      <PageHeroBanner
        eyebrow="PACK SIZES & PRICING"
        title="BIRMAL Pine Floor Cleaner"
        description="Concentrated neutral-pH cleaner available in 200 ml, 500 ml, 1 Litre, and 5 Litre packs for Indian homes and institutions."
      >
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#pack-comparison"
            className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
          >
            <span>Compare Pack Sizes</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={pdfUrl}
            download="BIRMAL-Floor-Cleaner-Official-Catalogue-2026.pdf"
            className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-white hover:bg-brand-sage text-brand-pine border border-brand-border text-xs font-bold uppercase tracking-wider"
          >
            <FileText className="w-4 h-4 text-brand-emerald" />
            <span>Download 2026 Catalogue</span>
          </a>
        </div>
      </PageHeroBanner>

      {/* Interactive Pack Switcher */}
      <PackSelectorShowcase tradeHref="#pack-comparison" />

      {/* Formulation Deep-Dive Tabs */}
      <section className="bg-brand-sand border-y border-brand-border py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-brand-border text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Formulation Highlights
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
              Inside Every Bottle
            </h2>
          </div>

          <Tabs.Root value={activeTabId} onValueChange={setActiveTabId} className="space-y-6">
            <Tabs.List
              aria-label="Formulation Benefits"
              className="flex flex-wrap justify-center gap-2.5"
            >
              {BRAND_CONFIG.benefitTabs.map((tab) => {
                const Icon = TAB_ICONS[tab.icon as keyof typeof TAB_ICONS] || Sparkles;
                const active = tab.id === activeTabId;
                return (
                  <Tabs.Trigger
                    key={tab.id}
                    value={tab.id}
                    className={`inline-flex items-center gap-2 px-5 min-h-[46px] rounded-full text-xs font-extrabold transition-all border ${
                      active
                        ? "bg-brand-pine text-white border-brand-pine shadow-sm"
                        : "bg-white text-brand-pine border-brand-border hover:border-brand-emerald/40"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${active ? "text-emerald-300" : "text-brand-emerald"}`}
                    />
                    <span>{tab.title}</span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            <div className="bg-white rounded-[28px] border border-brand-border shadow-soft p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-6 space-y-5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
                      {currentTab.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-brand-pine-muted leading-relaxed">
                      {currentTab.description}
                    </p>
                    <ul className="space-y-2.5 pt-1">
                      {currentTab.bulletPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm font-medium text-brand-pine"
                        >
                          <span className="w-5 h-5 rounded-full bg-brand-sage text-brand-emerald flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-brand-border bg-brand-sand">
                      <Image
                        src={currentTab.image}
                        alt={currentTab.headline}
                        width={1200}
                        height={750}
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Tabs.Root>
        </div>
      </section>

      {/* Consumer Pack Comparison & MRPs */}
      <section id="pack-comparison" className="bg-brand-canvas py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
                Consumer Pack Guide • All Inclusive
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
                Compare Pack Sizes &amp; MRPs
              </h2>
            </div>

            <Link
              href="/bulk-floor-cleaner/"
              className="btn-interactive inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-brand-pine hover:bg-brand-emerald text-white text-xs font-extrabold uppercase tracking-wider self-start sm:self-auto"
            >
              <span>Wholesale &amp; Bulk Inquiries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-brand-border shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-brand-sand border-b border-brand-border text-[11px] font-extrabold uppercase tracking-wider text-brand-pine">
                    <th className="py-4 px-5">Pack Size</th>
                    <th className="py-4 px-5">Best For</th>
                    <th className="py-4 px-5">5L Buckets / Bottle</th>
                    <th className="py-4 px-5">Total Solution</th>
                    <th className="py-4 px-5">Consumer MRP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-sm">
                  {BRAND_CONFIG.products.map((pack) => (
                    <tr key={pack.id} className="hover:bg-brand-canvas transition-colors">
                      <td className="py-4 px-5 font-extrabold text-brand-pine">
                        <a
                          href={`/products/?size=${pack.id}#packs`}
                          className="underline underline-offset-4"
                        >
                          {pack.volume}
                        </a>
                        {pack.isBestseller && (
                          <span className="ml-2 px-2 py-0.5 rounded-full bg-brand-crimson text-white text-[10px] font-extrabold uppercase tracking-wider">
                            Popular
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-brand-pine-muted">{pack.bestFor}</td>
                      <td className="py-4 px-5 font-bold text-brand-emerald tabular-nums">
                        ~{pack.bucketsCount} buckets
                      </td>
                      <td className="py-4 px-5 text-brand-pine-muted tabular-nums">
                        {pack.solutionLitres}L+
                      </td>
                      <td className="py-4 px-5 font-extrabold text-brand-pine tabular-nums">
                        ₹{pack.mrp.toLocaleString("en-IN")}.00
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3.5 bg-brand-sand/60 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-brand-pine-muted">
              <span>
                Standard dilution:{" "}
                <strong className="text-brand-pine">2 caps (15 ml) per 5L bucket</strong>
              </span>
              <span>
                MRPs are inclusive of all taxes. For shop or bulk quotes call{" "}
                {BRAND_CONFIG.contacts.primaryPhone}.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use + Calculator */}
      <HowToUseAndCalculator />
    </div>
  );
}
