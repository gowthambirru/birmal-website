import { SearchData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ShieldCheck, Sparkles, HeartHandshake, Leaf, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/about/");

export default function AboutPage() {
  const pillars = [
    {
      num: "01",
      icon: ShieldCheck,
      title: "Consistent Batch Quality",
      desc: "Blended in Mallapur, Hyderabad under Birrumalae Pharma controls for dependable 99.9% germ protection.",
    },
    {
      num: "02",
      icon: Leaf,
      title: "Distilled Pine Freshness",
      desc: "Natural pine oil removes damp kitchen and bathroom odours cleanly instead of masking them.",
    },
    {
      num: "03",
      icon: Sparkles,
      title: "Gentle on Stone Floors",
      desc: "Acid-free pH 7.0 balance keeps Italian marble, granite, and ceramic tiles bright without haze.",
    },
    {
      num: "04",
      icon: HeartHandshake,
      title: "Concentrated Value",
      desc: "Two caps (15 ml) clean a full 5L bucket—more washes per bottle and less plastic waste.",
    },
  ];

  return (
    <div className="w-full bg-brand-canvas">
      <SearchData path="/about/" />
      <PageHeroBanner
        eyebrow="OUR STORY"
        title="About BIRMAL & Birrumalae Pharma"
        description="Birrumalae Pharma Pvt Ltd manufactures BIRMAL concentrated pine floor cleaner in Mallapur, Hyderabad for homes and workplaces."
      />

      {/* Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div data-stagger className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* 2 Clean Lifestyle Frames */}
          <div className="lg:col-span-6 relative pb-8 sm:pb-10">
            <div className="rounded-3xl overflow-hidden border border-brand-border shadow-soft aspect-[16/10] bg-brand-sand">
              <Image
                src="/images/lifestyle/about-indoor.webp"
                alt="Clean marble living room floor with BIRMAL"
                width={1200}
                height={669}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="hidden sm:block absolute -bottom-2 right-4 w-3/5 rounded-2xl overflow-hidden border-4 border-brand-canvas shadow-soft-lg aspect-[16/10] bg-brand-sand">
              <Image
                src="/images/lifestyle/about-balcony.webp"
                alt="Clean sunlit granite balcony with BIRMAL"
                width={1200}
                height={669}
                sizes="300px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Concise Story Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-emerald block">
                Made in Mallapur, Hyderabad
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em] leading-[1.15]">
                Less Water. Honest Yield. Stone-Safe Clean.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-brand-pine-muted leading-relaxed">
              We created BIRMAL under{" "}
              <strong className="text-brand-pine">{BRAND_CONFIG.companyLegalName}</strong> to
              replace watered-down phenyls and harsh acid cleaners that slowly etch Indian marble.
            </p>
            <p className="text-sm sm:text-base text-brand-pine-muted leading-relaxed">
              Two caps (15 ml) in 5 litres of water cut kitchen oil, dust, and footprints
              quickly—leaving a crisp pine finish that is safe barefoot once dry.
            </p>

            {/* Statutory Registration Card */}
            <div className="p-5 rounded-2xl bg-brand-sand border border-brand-border space-y-1.5 text-xs text-brand-pine-muted">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-emerald block">
                Corporate &amp; Plant Details
              </span>
              <p className="text-brand-pine font-bold">{BRAND_CONFIG.companyLegalName}</p>
              <p>
                CIN: <strong className="text-brand-pine">{BRAND_CONFIG.cin}</strong> • PAN:{" "}
                <strong className="text-brand-pine">{BRAND_CONFIG.pan}</strong>
              </p>
              <p>{BRAND_CONFIG.contacts.address.full}</p>
            </div>

            <div>
              <Link
                href="/products/"
                className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
              >
                <span>See All Pack Sizes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="bg-brand-sand border-y border-brand-border py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-brand-border text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Our Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-pine tracking-[-0.02em]">
              Four Promises in Every Batch
            </h2>
          </div>

          <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="bg-white rounded-2xl p-6 border border-brand-border shadow-soft flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-brand-sage text-brand-emerald flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="text-xs font-extrabold text-brand-pine-muted/50 tabular-nums">
                        {p.num}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-brand-pine mb-1.5">{p.title}</h3>
                    <p className="text-sm text-brand-pine-muted leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}
