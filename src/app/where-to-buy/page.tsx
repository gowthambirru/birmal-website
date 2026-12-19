import { SearchData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { ExternalLink, Mail, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/where-to-buy/");

export default function WhereToBuyPage() {
  const retailAndWholesale = BRAND_CONFIG.retailPartners.filter((p) => p.category !== "online");

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <SearchData path="/where-to-buy/" />
      <PageHeroBanner
        eyebrow="ONLINE & RETAIL STORES"
        title="Where to Buy BIRMAL"
        description="Send your PIN code and preferred pack size to our Hyderabad team to confirm stock, delivery options and current prices."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Online Order Section */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Home Delivery
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
              Order online or contact BIRMAL
            </h2>
            <p className="text-sm text-brand-pine-muted">
              Available in 200 ml (₹70), 500 ml (₹170), 1 Litre (₹330), and 5 Litres (₹1,450).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Amazon */}
            <div className="bg-white rounded-3xl p-7 border border-brand-border shadow-soft flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="h-12 flex items-center">
                  <Image
                    src="/images/partners/amazon.svg"
                    alt="Amazon India"
                    width={140}
                    height={42}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-extrabold text-brand-pine">Amazon India</h3>
                <p className="text-sm text-brand-pine-muted leading-relaxed">
                  Search for BIRMAL and check the pack size, seller and delivery date for your PIN
                  code.
                </p>
              </div>
              <a
                href={BRAND_CONFIG.marketplace.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-pine hover:bg-brand-pine-deep text-white text-xs font-extrabold uppercase tracking-wider"
              >
                <span>Search Amazon</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Flipkart */}
            <div className="bg-white rounded-3xl p-7 border border-brand-border shadow-soft flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="h-12 flex items-center">
                  <Image
                    src="/images/partners/flipkart.svg"
                    alt="Flipkart"
                    width={140}
                    height={42}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-extrabold text-brand-pine">Flipkart</h3>
                <p className="text-sm text-brand-pine-muted leading-relaxed">
                  Look for the BIRMAL name on the label and confirm the seller and price before
                  ordering.
                </p>
              </div>
              <a
                href={BRAND_CONFIG.marketplace.flipkartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-[#2874F0] hover:bg-blue-700 text-white text-xs font-extrabold uppercase tracking-wider"
              >
                <span>Search Flipkart</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Customer care */}
            <div className="bg-brand-sand rounded-3xl p-7 border border-brand-emerald/35 shadow-soft flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-full bg-brand-emerald text-white flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-brand-pine">BIRMAL Customer Care</h3>
                <p className="text-sm text-brand-pine-muted leading-relaxed">
                  Call our customer care team in Mallapur, Hyderabad at{" "}
                  {BRAND_CONFIG.contacts.primaryPhone} for home orders or 5L bulk cans.
                </p>
              </div>
              <a
                href={`mailto:${BRAND_CONFIG.contacts.corporateEmail}?subject=BIRMAL%20order%20enquiry`}
                className="btn-interactive inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
              >
                <Mail className="w-4 h-4" />
                <span>Email an order enquiry</span>
              </a>
            </div>
          </div>
        </section>

        {/* Retail & Wholesale Chains */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-sage border border-brand-emerald/20 text-brand-emerald text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Supermarkets &amp; B2B
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
              Check availability with your local retailer
            </h2>
            <p className="text-sm text-brand-pine-muted">
              Stock varies by branch. Please confirm the pack size and price before travelling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {retailAndWholesale.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-2xl p-6 border border-brand-border shadow-soft flex flex-col justify-between gap-4"
              >
                <div className="h-12 flex items-center">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={130}
                    height={40}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-emerald">
                    {partner.category}
                  </span>
                  <h3 className="text-base font-extrabold text-brand-pine">{partner.name}</h3>
                  <p className="text-xs text-brand-pine-muted leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stockist CTA */}
        <section className="bg-brand-sand rounded-3xl p-8 sm:p-10 border border-brand-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
              Want to Stock BIRMAL in Your Store?
            </h3>
            <p className="text-sm text-brand-pine-muted">
              Available in 200 ml, 500 ml, 1L, and 5L bulk cartons for supermarkets, clinics, and
              kirana outlets.
            </p>
          </div>
          <Link
            href="/bulk-floor-cleaner/"
            className="btn-interactive inline-flex items-center gap-2 px-7 min-h-[48px] rounded-full bg-brand-pine hover:bg-brand-emerald text-white text-xs font-extrabold uppercase tracking-wider shrink-0"
          >
            <span>Inquire for Wholesale</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
