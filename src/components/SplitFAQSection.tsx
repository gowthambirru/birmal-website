"use client";

import { CardPhoto } from "./CardPhoto";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { BRAND_CONFIG } from "@/config/brand";
import { ChevronDown, ArrowRight } from "lucide-react";

export function SplitFAQSection() {
  const faqs = BRAND_CONFIG.faqs.slice(0, 5);

  return (
    <section className="question-band py-16 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-stagger className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Clean Visual Feature Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-[28px] overflow-hidden border border-brand-border shadow-soft aspect-[4/3]">
              <CardPhoto
                src="/images/lifestyle/birmal/pine.webp"
                alt="BIRMAL Concentrated Pine Floor Cleaner splash"
                width={1448}
                height={1086}
                sizes="(min-width: 1280px) 477px, (min-width: 1024px) calc(41.67vw - 56px), (min-width: 640px) calc(100vw - 50px), calc(100vw - 34px)"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side: Accessible Radix UI Accordion */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
                Common questions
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
