import Link from "next/link";
import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer
      data-nosnippet=""
      className="w-full bg-brand-pine text-white border-t border-brand-pine-deep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand, Address & Contact */}
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-2xl px-3.5 py-2 shadow-soft"
            >
              <Image
                src="/images/birmal-logo-cutout.webp"
                alt="BIRMAL Concentrated Floor Cleaner"
                width={126}
                height={84}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                {BRAND_CONFIG.companyLegalName}
              </p>
              <p className="text-sm text-emerald-50/80 leading-relaxed max-w-sm">
                Concentrated pine floor cleaner crafted in Hyderabad for clean, streak-free Indian
                homes and workplaces.
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-emerald-50/90 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-1" strokeWidth={1.75} />
                <span className="leading-relaxed text-xs sm:text-sm text-emerald-50/85">
                  {BRAND_CONFIG.contacts.address.full}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" strokeWidth={1.75} />
                <a
                  href={`tel:${BRAND_CONFIG.contacts.primaryPhone.replaceAll(" ", "")}`}
                  className="font-semibold hover:text-emerald-300 transition-colors"
                >
                  {BRAND_CONFIG.contacts.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" strokeWidth={1.75} />
                <a
                  href={`mailto:${BRAND_CONFIG.contacts.email}`}
                  className="hover:text-emerald-300 transition-colors underline underline-offset-4"
                >
                  {BRAND_CONFIG.contacts.email}
                </a>
                <span className="text-emerald-400/50">•</span>
                <a
                  href={`mailto:${BRAND_CONFIG.contacts.corporateEmail}`}
                  className="text-xs text-emerald-100/75 hover:text-emerald-300 transition-colors"
                >
                  {BRAND_CONFIG.contacts.corporateEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-300">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-50/85">
              {[
                { href: "/", label: "Home" },
                { href: "/products/", label: "Pack Sizes & MRPs" },
                { href: "/catalogue/", label: "2026 Price Catalogue" },
                { href: "/about/", label: "About Us" },
                { href: "/gallery/", label: "Product Gallery" },
                { href: "/faq/", label: "FAQs" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-emerald-300 transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Buy, Trade & Statutory */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-300">
              Orders &amp; Trade
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-50/85">
              <li>
                <Link
                  href="/where-to-buy/"
                  className="hover:text-emerald-300 transition-colors inline-block py-0.5"
                >
                  Where to Buy (Online &amp; Retail)
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-floor-cleaner/"
                  className="hover:text-emerald-300 transition-colors inline-block py-0.5"
                >
                  Bulk Floor Cleaner in Hyderabad
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/#dealership"
                  className="hover:text-emerald-300 transition-colors inline-block py-0.5"
                >
                  Distributor &amp; Retail Inquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="hover:text-emerald-300 transition-colors inline-block py-0.5"
                >
                  Contact Customer Care
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={`mailto:${BRAND_CONFIG.contacts.corporateEmail}?subject=BIRMAL%20order%20enquiry`}
                className="btn-interactive inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-brand-emerald hover:bg-brand-emerald-bright text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
              >
                <Mail className="w-4 h-4" />
                <span>Email an order enquiry</span>
              </a>
            </div>

            <div className="pt-3 text-[11px] text-emerald-100/60 space-y-0.5">
              <p>CIN: {BRAND_CONFIG.cin}</p>
              <p>PAN: {BRAND_CONFIG.pan}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/70">
          <p>© 2026 BIRMAL — {BRAND_CONFIG.companyLegalName}. All rights reserved.</p>
          <p>Made in Hyderabad, Telangana • birmal.in</p>
        </div>
      </div>
    </footer>
  );
}
