"use client";

import { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = BRAND_CONFIG.testimonials;
  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setStartIndex((i) => (i + 1) % testimonials.length);

  const visible = [
    testimonials[startIndex],
    testimonials[(startIndex + 1) % testimonials.length],
    testimonials[(startIndex + 2) % testimonials.length],
  ];

  return (
    <section className="bg-brand-canvas py-16 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Trusted at Home &amp; Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
              What Buyers Notice First
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="w-11 h-11 rounded-full bg-white border border-brand-border text-brand-pine hover:bg-brand-sage hover:border-brand-emerald/40 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="w-11 h-11 rounded-full bg-white border border-brand-border text-brand-pine hover:bg-brand-sage hover:border-brand-emerald/40 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-brand-border shadow-soft flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-brand-pine leading-relaxed font-medium">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-brand-border/80">
                <div className="w-10 h-10 rounded-full bg-brand-sage text-brand-pine font-extrabold text-xs flex items-center justify-center shrink-0">
                  {item.avatarText}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-brand-pine">{item.name}</h3>
                  <p className="text-xs text-brand-pine-muted">
                    {item.role} • {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
