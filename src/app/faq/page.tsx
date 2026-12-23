"use client";

import { useState } from "react";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Search, ChevronDown, Phone, MessageCircle } from "lucide-react";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Product & Safety", "Usage & Dilution", "Orders & Dealership"];

  const filteredFaqs = BRAND_CONFIG.faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q || faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="HELP & ANSWERS"
        title="BIRMAL Floor Cleaner FAQs"
        description="Straight answers on dilution ratios, marble floor safety, pack MRPs, and bulk orders."
      >
        <div className="pt-3 max-w-lg mx-auto">
          <div className="relative">
            <input
              type="text"
              aria-label="Search frequently asked questions"
              placeholder="Search FAQs (marble, dilution, pets, MRP)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 min-h-[48px] pl-12 rounded-full bg-white text-brand-pine placeholder-brand-pine-muted/60 text-sm border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-emerald shadow-soft"
            />
            <Search
              className="w-4 h-4 text-brand-pine-muted absolute left-4.5 top-1/2 -translate-y-1/2"
              style={{ left: "1.1rem" }}
            />
          </div>
        </div>
      </PageHeroBanner>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 min-h-[44px] rounded-full text-xs font-extrabold tracking-wide transition-colors border ${
                  active
                    ? "bg-brand-pine text-white border-brand-pine shadow-sm"
                    : "bg-white text-brand-pine border-brand-border hover:bg-brand-sage"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Radix UI Accessible Accordion */}
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-brand-border space-y-3">
            <p className="text-base font-bold text-brand-pine">No matching questions found.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-5 min-h-[44px] rounded-full bg-brand-sage text-brand-pine text-xs font-extrabold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <Accordion.Root data-stagger type="multiple" defaultValue={["dilution-ratio"]} className="space-y-3">
            {filteredFaqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="rounded-2xl border border-brand-border bg-white shadow-sm data-[state=open]:border-brand-emerald/45 overflow-hidden"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group w-full flex items-center justify-between text-left px-5 sm:px-6 py-4 min-h-[56px] gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-emerald block mb-0.5">
                        {faq.category}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-brand-pine group-hover:text-brand-emerald transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-brand-canvas border border-brand-border flex items-center justify-center shrink-0 text-brand-pine group-data-[state=open]:bg-brand-emerald group-data-[state=open]:text-white group-data-[state=open]:border-brand-emerald transition-colors">
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content
                  forceMount
                  className="faq-answer data-[state=closed]:hidden px-5 sm:px-6 pb-5 text-sm text-brand-pine-muted leading-relaxed"
                >
                  {faq.answer}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        )}

        {/* Direct Help Box */}
        <div className="bg-brand-sand rounded-3xl p-6 sm:p-8 border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-pine">
              Need Bulk Rates or Custom Advice?
            </h3>
            <p className="text-sm text-brand-pine-muted">
              Call our Hyderabad customer care desk at {BRAND_CONFIG.contacts.primaryPhone}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`tel:${BRAND_CONFIG.contacts.primaryPhone.replaceAll(" ", "")}`}
              className="btn-interactive inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-white border border-brand-border text-brand-pine text-xs font-extrabold uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 text-brand-emerald" />
              <span>Call Desk</span>
            </a>
            <Link
              href="/bulk-floor-cleaner/"
              className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[44px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Estimate bulk supply</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
