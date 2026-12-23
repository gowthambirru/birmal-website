import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SearchData } from "@/components/SearchData";
import { BRAND_CONFIG } from "@/config/brand";
import { BulkCalculator } from "@/components/BulkCalculator";
import { bucketCost, doseMl } from "@/lib/usage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/bulk-floor-cleaner/");

export default function BulkPage() {
  const can = BRAND_CONFIG.products.find((pack) => pack.id === "5l");
  if (!can) throw new Error("Missing BIRMAL 5 L pack");
  return (
    <div className="bg-brand-canvas">
      <SearchData path="/bulk-floor-cleaner/" />
      <section className="mx-auto max-w-6xl grid items-center md:grid-cols-[1.5fr_1fr] gap-8 px-5 py-12 sm:px-8 sm:py-16">
        <div className="intro space-y-5">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-emerald">
            Birrumalae Pharma · Mallapur, Hyderabad
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Bulk floor cleaner in Hyderabad
          </h1>
          <p className="text-brand-pine-muted leading-relaxed">
            Birrumalae Pharma supplies Birmal concentrated pine floor cleaner in 5 litre cans for
            shops, vehicle showrooms, offices and apartment buildings. Send us your delivery PIN
            code and monthly requirement to check availability, freight and lead time.
          </p>
          <p className="font-bold">
            5 L can · MRP ₹{can.mrp.toLocaleString("en-IN")} including taxes
          </p>
          <p className="text-brand-pine-muted">
            About <strong className="text-brand-pine">₹{bucketCost(can)} per bucket</strong> at MRP.
            Each can makes {can.bucketsCount} full 5 litre buckets at {doseMl} ml per bucket.
          </p>
          <div className="flex gap-5 flex-wrap items-center">
            <Link
              href="/contact/?type=wholesale&size=5l#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine text-white font-bold px-6 py-3"
            >
              <Mail size={18} /> Request a 5 L quote
            </Link>
            <Link
              href="/products/?size=5l#packs"
              className="font-bold underline underline-offset-4"
            >
              See pack details
            </Link>
          </div>
        </div>
        <div className="relative flex items-center justify-center rounded-3xl bg-brand-sage p-6">
          <Image
            src={can.cutoutImage}
            alt="BIRMAL 5 litre concentrated pine floor cleaner can"
            width={420}
            height={844}
            priority
            className="w-auto h-60 sm:h-80 drop-shadow-xl"
          />
        </div>
      </section>
      <section className="border-y border-brand-border bg-brand-sand">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-5">
          <h2 className="font-display text-3xl font-bold">How many cans do you need each month?</h2>
          <p className="text-brand-pine-muted max-w-3xl leading-relaxed">
            Estimate your monthly supply at {doseMl} ml per 5 litres of water, rounded up to whole cans.
            Take any stock you have left into account before ordering.
          </p>
          <BulkCalculator pack={can} />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16 space-y-6">
        <h2 className="font-display text-3xl font-bold">Planning a cleaning routine for your business</h2>
        <div className="grid md:grid-cols-3 gap-6 leading-relaxed text-brand-pine-muted">
          <div>
            <h3 className="font-bold text-brand-pine mb-2">Shops and showrooms</h3>
            <p>Count the buckets for the entrance and sales floor separately. Two buckets a day
              for 26 days use 780 ml, so a 1 L bottle covers that month.</p>
          </div>
          <div>
            <h3 className="font-bold text-brand-pine mb-2">Theatres and shared spaces</h3>
            <p>Include lobby refills between shows and the last clean after closing. Ten buckets a
              day for 30 days use 4.5 L, leaving 500 ml from a new can.</p>
          </div>
          <div>
            <h3 className="font-bold text-brand-pine mb-2">Industrial premises</h3>
            <p>Plan routine mopping of tiled offices, corridors and reception areas separately
              from production floors that need specialist degreasers or disinfectants.</p>
          </div>
        </div>
        <p className="max-w-3xl text-brand-pine-muted leading-relaxed">
          Buying for a pet shop or chicken shop? Check the label and your premises’ hygiene
          requirements first. Ask us about the formulation before use near animals or food.
        </p>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          <Link className="font-bold underline underline-offset-4" href="/faq/">Floor care questions</Link>
          <Link href="/products/#how-to-use" className="inline-flex gap-2 items-center font-bold">
            See how to mix BIRMAL <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section data-reveal className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-4">
        <h2 className="font-display text-3xl font-bold">Buying for a retail shop?</h2>
        <p className="text-brand-pine-muted max-w-3xl leading-relaxed">
          For resale, tell us your shop name, town and preferred mix of 200 ml, 500 ml, 1 L and 5 L
          packs. Ask our team about carton quantities, minimum orders and distributor terms for your
          area.
        </p>
        <Link className="inline-flex gap-2 items-center font-bold" href="/contact/?type=wholesale#enquiry">
          Contact the sales team <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
