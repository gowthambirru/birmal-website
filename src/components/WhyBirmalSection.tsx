"use client";

import { useState } from "react";
import Image from "next/image";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND_CONFIG } from "@/config/brand";
import { Droplets, Sparkles, Layers, ShieldCheck, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  Droplets,
  Sparkles,
  Layers,
  ShieldCheck,
} as const;

export function WhyBirmalSection() {
  const [activeSurfaceId, setActiveSurfaceId] = useState(
    BRAND_CONFIG.surfaceGuides[0].id
  );
  const activeSurface =
    BRAND_CONFIG.surfaceGuides.find((s) => s.id === activeSurfaceId) ||
    BRAND_CONFIG.surfaceGuides[0];

  return (
    <section
      id="why-birmal"
      className="bg-brand-sand border-y border-brand-border py-16 sm:py-22 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Section Heading + Clean 2x2 Benefit Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-brand-border text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
                Why Birmal
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em] leading-[1.15]">
                Built for Real Indian Floors
              </h2>
              <p className="text-sm sm:text-base text-brand-pine-muted max-w-lg mx-auto lg:mx-0">
                High-density pine oil concentrate engineered by Birrumalae Pharma in Hyderabad—less waste, clean shine, lasting freshness.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BRAND_CONFIG.benefitHighlights.map((item) => {
                const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP] || Sparkles;
                return (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl p-6 border border-brand-border hover:border-brand-emerald/45 shadow-soft transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-sage text-brand-emerald flex items-center justify-center mb-4 transition-colors group-hover:bg-brand-emerald group-hover:text-white">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-base font-extrabold text-brand-pine tracking-tight mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-pine-muted leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Radix Tabs Surface Switcher */}
          <div className="lg:col-span-6">
            <Tabs.Root
              value={activeSurfaceId}
              onValueChange={setActiveSurfaceId}
              className="bg-white rounded-[28px] p-4 sm:p-6 border border-brand-border shadow-soft space-y-5"
            >
              {/* Clickable Surface Pills */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-pine-muted px-1">
                  Tap a Surface
                </span>
                <Tabs.List
                  aria-label="Floor Surfaces"
                  className="flex flex-wrap gap-2"
                >
                  {BRAND_CONFIG.surfaceGuides.map((surface) => {
                    const isActive = surface.id === activeSurfaceId;
                    return (
                      <Tabs.Trigger
                        key={surface.id}
                        value={surface.id}
                        className={`px-4 min-h-[44px] rounded-full text-xs font-bold transition-all duration-200 border ${
                          isActive
                            ? "bg-brand-pine text-white border-brand-pine shadow-sm"
                            : "bg-brand-canvas text-brand-pine border-brand-border hover:bg-brand-sage hover:border-brand-emerald/30"
                        }`}
                      >
                        {surface.label}
                      </Tabs.Trigger>
                    );
                  })}
                </Tabs.List>
              </div>

              {/* Animated Visual Stage */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-brand-sand border border-brand-border">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSurface.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={activeSurface.image}
                      alt={`${activeSurface.sceneTitle} — ${activeSurface.label}`}
                      width={1200}
                      height={750}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-pine/80 via-brand-pine/15 to-transparent" />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-brand-pine text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                      {activeSurface.label} Safe
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-lg sm:text-xl font-bold font-display leading-tight">
                        {activeSurface.sceneTitle}
                      </p>
                      <p className="text-xs text-emerald-100/90 font-medium mt-0.5">
                        {activeSurface.sceneSubtitle}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Tip Panel */}
              <div className="flex items-start gap-3 px-4 py-3.5 rounded-2xl bg-brand-sage/60 border border-brand-emerald/15">
                <CheckCircle2
                  className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <p className="text-sm text-brand-pine leading-snug">
                  <strong className="font-bold">{activeSurface.label} tip:</strong>{" "}
                  {activeSurface.tip}
                </p>
              </div>
            </Tabs.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
