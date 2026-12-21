"use client";

import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { BRAND_CONFIG } from "@/config/brand";
import { ChevronDown, ArrowRight } from "lucide-react";

export function SplitFAQSection() {
  const faqs = BRAND_CONFIG.faqs.slice(0, 5);

  return (
    <section className="bg-white border-t border-brand-border py-16 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Clean Visual Feature Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-[28px] overflow-hidden border border-brand-border shadow-soft aspect-[4/3]">
              <Image
                src="/images/lifestyle/faq-splash.webp"
                alt="BIRMAL Concentrated Pine Floor Cleaner splash"
                width={1200}
                height={896}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-pine/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-emerald text-white text-[10px] font-extrabold uppercase tracking-wider mb-2">
                  Pure Pine Concentrate
                </span>
                <p className="font-display text-xl font-bold leading-snug">
                  Clean floors without sharp fumes or chalky stone haze.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Accessible Radix UI Accordion */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
                Quick Answers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
                Common Buyer Questions
              </h2>
            </div>

            <Accordion.Root
              type="single"
              collapsible
              defaultValue="safe-kids-pets"
              className="space-y-3"
            >
              {faqs.map((faq) => (
                <Accordion.Item
                  key={faq.id}
                  value={faq.id}
                  className="rounded-2xl border border-brand-border bg-brand-canvas data-[state=open]:bg-white data-[state=open]:border-brand-emerald/45 transition-colors overflow-hidden"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group w-full flex items-center justify-between text-left px-5 py-4 min-h-[52px] gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald">
                      <span className="text-sm sm:text-base font-bold text-brand-pine group-hover:text-brand-emerald transition-colors">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-pine group-data-[state=open]:bg-brand-emerald group-data-[state=open]:text-white group-data-[state=open]:border-brand-emerald transition-colors">
                        <ChevronDown className="w-4 h-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>

                  <Accordion.Content className="faq-answer px-5 pb-4 text-sm text-brand-pine-muted leading-relaxed">
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>

            <div className="pt-1">
              <Link
                href="/faq/"
                className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-pine hover:bg-brand-emerald text-white text-xs font-extrabold uppercase tracking-wider"
              >
                <span>View All FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
