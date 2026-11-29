"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative bg-brand-canvas overflow-x-clip pt-6 sm:pt-10 lg:pt-12 pb-14 sm:pb-20">
      {/* Subtle diagonal soft sage architectural accent on right half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[48%] h-full bg-brand-sage/65 -z-0 hidden lg:block"
        style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
              <span>2X Concentrated Pine Formula</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-brand-pine tracking-[-0.025em] leading-[1.08]"
            >
              Two Caps.{" "}
              <span className="text-brand-emerald">Five Litres.</span>{" "}
              <br className="hidden sm:block" />
              Mirror-Clean Floors.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="text-base sm:text-lg text-brand-pine-muted leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Concentrated pine floor cleaner crafted in Hyderabad for Indian marble, granite, and tiles—tough on grime, zero sticky residue.
            </motion.p>

            {/* Primary & Secondary Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <Link
                href="/products/"
                className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-pill hover:shadow-pill-hover group"
              >
                <span>Explore Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#how-to-use"
                className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 min-h-[48px] rounded-full bg-white hover:bg-brand-sage/60 text-brand-pine border border-brand-pine/20 text-xs sm:text-sm font-bold uppercase tracking-wider"
              >
                <span>How to Use</span>
              </Link>
            </motion.div>

            {/* Inline Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-brand-pine"
            >
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-brand-emerald shrink-0" strokeWidth={2.5} />
                2 Caps = 5L Water
              </span>
              <span className="text-brand-border hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-brand-emerald shrink-0" strokeWidth={2.5} />
                Marble &amp; Granite Safe
              </span>
              <span className="text-brand-border hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-brand-emerald shrink-0" strokeWidth={2.5} />
                99.9% Germ Protection
              </span>
            </motion.div>
          </div>

          {/* Right Column: Bright Living Room Scene + Crisp Layered Studio Bottle Cutouts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden border border-brand-border bg-brand-sand shadow-soft-lg aspect-[4/3] w-full">
              <Image
                src="/images/lifestyle/hero-living-mop.webp"
                alt="Woman mopping gleaming Indian marble living room floor"
                width={1200}
                height={896}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover object-left sm:object-center"
              />

              {/* Subtle warm floor scrim on bottom-right so layered bottles sit crisply */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/15 via-transparent to-transparent"
              />
            </div>

            {/* Crisp Transparent BIRMAL 1L & 5L Studio Cutouts resting in foreground right */}
            <div className="absolute -bottom-3 right-2 sm:-bottom-4 sm:right-5 flex items-end pointer-events-none select-none z-20">
              {/* 1L Family Pack */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative -mr-3 sm:-mr-4 z-20 pointer-events-auto"
              >
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[78%] h-3 rounded-full bg-black/25 blur-sm"
                />
                <Image
                  src="/images/products/bottle-1l-cutout.webp"
                  alt="BIRMAL 1 Litre Pine Floor Cleaner Bottle"
                  width={298}
                  height={770}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 84px, 145px"
                  className="h-28 sm:h-44 lg:h-48 w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,58,38,0.22)]"
                />
              </motion.div>

              {/* 5L Commercial Can */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 pointer-events-auto"
              >
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[82%] h-3.5 rounded-full bg-black/25 blur-sm"
                />
                <Image
                  src="/images/products/bottle-5l-cutout.webp"
                  alt="BIRMAL 5 Litre Concentrated Cleaner Can"
                  width={420}
                  height={844}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 104px, 180px"
                  className="h-36 sm:h-52 lg:h-60 w-auto object-contain drop-shadow-[0_16px_22px_rgba(15,58,38,0.24)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
