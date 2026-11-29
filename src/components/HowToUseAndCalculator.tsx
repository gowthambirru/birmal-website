"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";
import { Calculator } from "lucide-react";

export function HowToUseAndCalculator() {
  const [mopsPerWeek, setMopsPerWeek] = useState<number>(7);
  const [selectedPackId, setSelectedPackId] = useState<string>("1l");

  const selectedPack =
    BRAND_CONFIG.products.find((p) => p.id === selectedPackId) ||
    BRAND_CONFIG.products[2];

  // Standard dose: 2 caps = 15 ml per 5L bucket
  const bucketsPerBottle = Math.floor(selectedPack.volumeMl / 15);
  const weeksLasting = bucketsPerBottle / mopsPerWeek;
  const costPerBucket = selectedPack.mrp / bucketsPerBottle;

  const durationText =
    weeksLasting >= 8
      ? `${(weeksLasting / 4.33).toFixed(1)} months`
      : `${Math.max(1, Math.round(weeksLasting))} weeks`;

  return (
    <section
      id="how-to-use"
      className="bg-white border-t border-brand-border py-16 sm:py-22 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Clean 3-Step Visual Timeline */}
        <div>
          <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Simple Routine
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
              Three Steps. Zero Second Rinse.
            </h2>
            <p className="text-sm sm:text-base text-brand-pine-muted">
              Dilute two caps in half a bucket, mop evenly, and let the floor air-dry clean.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_CONFIG.usageSteps.map((step) => (
              <div
                key={step.step}
                className="group bg-brand-canvas rounded-3xl border border-brand-border overflow-hidden shadow-soft flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-sand">
                  <Image
                    src={step.image}
                    alt={step.title}
                    width={1200}
                    height={896}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-brand-pine text-xs font-extrabold shadow-sm">
                    Step 0{step.step}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-lg font-extrabold text-brand-pine tracking-tight">
                    {step.shortTitle}
                  </h3>
                  <p className="text-sm text-brand-pine-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive Bucket Value Calculator */}
        <div className="bg-brand-sand rounded-[32px] border border-brand-border p-6 sm:p-10 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Controls Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-emerald">
                  <Calculator className="w-4 h-4" />
                  <span>Bucket Value Estimator</span>
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine tracking-[-0.02em]">
                  See How Long One Bottle Lasts
                </h3>
                <p className="text-sm text-brand-pine-muted">
                  Based on the recommended 2-cap (15 ml) dose per 5-litre mop bucket.
                </p>
              </div>

              {/* Pack Selection Pills */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-pine-muted block">
                  1. Select Bottle Size
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {BRAND_CONFIG.products.map((p) => {
                    const active = p.id === selectedPackId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPackId(p.id)}
                        className={`min-h-[44px] px-2 rounded-xl text-xs font-extrabold transition-all border ${
                          active
                            ? "bg-brand-pine text-white border-brand-pine shadow-sm"
                            : "bg-white text-brand-pine border-brand-border hover:border-brand-emerald/40"
                        }`}
                      >
                        {p.volume}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weekly Frequency Slider */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-brand-pine-muted">
                    2. Mopping Frequency
                  </span>
                  <span className="font-extrabold text-brand-pine bg-white px-3 py-1 rounded-full border border-brand-border tabular-nums">
                    {mopsPerWeek} {mopsPerWeek === 1 ? "time" : "times"} / week
                  </span>
                </div>
                <div className="min-h-[44px] flex items-center">
                  <input
                    type="range"
                    aria-label="Mops per week"
                    min={1}
                    max={14}
                    step={1}
                    value={mopsPerWeek}
                    onChange={(e) => setMopsPerWeek(Number(e.target.value))}
                    className="birmal-slider"
                  />
                </div>
                <div className="flex justify-between text-[11px] font-medium text-brand-pine-muted">
                  <span>1x / wk (Light)</span>
                  <span>7x / wk (Daily)</span>
                  <span>14x / wk (Twice Daily)</span>
                </div>
              </div>
            </div>

            {/* Results Readout Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-brand-border text-center sm:text-left shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-pine-muted block">
                  Full 5L Buckets
                </span>
                <div className="text-3xl font-black text-brand-pine tabular-nums mt-2">
                  {bucketsPerBottle}
                </div>
                <span className="text-xs text-brand-pine-muted mt-1 block">
                  per {selectedPack.volume} bottle
                </span>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-brand-emerald/35 text-center sm:text-left shadow-sm ring-1 ring-brand-emerald/15">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-emerald block">
                  Estimated Duration
                </span>
                <div className="text-3xl font-black text-brand-emerald tabular-nums mt-2">
                  {durationText}
                </div>
                <span className="text-xs text-brand-pine-muted mt-1 block">
                  at {mopsPerWeek} washes / week
                </span>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-brand-border text-center sm:text-left shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-pine-muted block">
                  Cost Per Bucket
                </span>
                <div className="text-3xl font-black text-brand-pine tabular-nums mt-2">
                  ₹{costPerBucket.toFixed(2)}
                </div>
                <span className="text-xs text-brand-pine-muted mt-1 block">
                  on ₹{selectedPack.mrp} MRP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
