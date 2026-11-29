"use client";

import { motion } from "framer-motion";

interface PageHeroBannerProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
  surface?: "sand" | "canvas";
}

/**
 * Bright editorial inner-page hero banner with clean hairline border
 * and lightweight GPU entrance motion.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  description,
  children,
  surface = "sand",
}: PageHeroBannerProps) {
  return (
    <section
      className={`relative pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-brand-border overflow-x-clip ${
        surface === "sand" ? "bg-brand-sand" : "bg-brand-canvas"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[320px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(234, 244, 238, 0.95) 0%, rgba(234, 244, 238, 0) 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
          <span>{eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.05, ease: "easeOut" }}
          className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12] text-brand-pine"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.1, ease: "easeOut" }}
          className="text-sm sm:text-base text-brand-pine-muted leading-relaxed max-w-xl mx-auto"
        >
          {description}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15, ease: "easeOut" }}
            className="pt-2"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
