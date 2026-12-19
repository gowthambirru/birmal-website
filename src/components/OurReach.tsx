import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowRight } from "lucide-react";

export function OurReach() {
  return (
    <section className="bg-brand-sand border-y border-brand-border py-14 sm:py-18 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-brand-border text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Orders &amp; availability
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine tracking-[-0.02em]">
              Check local stock and online options
            </h2>
          </div>

          <Link
            href="/where-to-buy/"
            className="btn-interactive inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full bg-white hover:bg-brand-sage text-brand-pine border border-brand-border text-xs font-extrabold uppercase tracking-wider self-center md:self-auto"
          >
            <span>Where to Buy</span>
            <ArrowRight className="w-4 h-4 text-brand-emerald" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {BRAND_CONFIG.retailPartners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-2xl border border-brand-border p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 shadow-sm hover:border-brand-emerald/40 transition-colors"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={130}
                height={42}
                className="max-h-9 sm:max-h-10 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
