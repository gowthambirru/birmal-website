import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowRight } from "lucide-react";

export function OurReach() {
  return (
    <section className="stock-band py-14 sm:py-18 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.02em]">
              Find Birmal near you
            </h2>
          </div>

          <Link
            href="/where-to-buy/"
            className="btn-interactive inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full bg-brand-lime hover:bg-white text-brand-pine border border-brand-border text-xs font-extrabold uppercase tracking-wider self-center md:self-auto"
          >
            <span>Where to Buy</span>
            <ArrowRight className="w-4 h-4 text-brand-emerald" />
          </Link>
        </div>

        <div data-stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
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
