import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SearchData } from "@/components/SearchData";
import { BRAND_CONFIG } from "@/config/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/bulk-floor-cleaner/");

export default function BulkPage() {
  const can = BRAND_CONFIG.products.find((pack) => pack.id === "5l");
  if (!can) throw new Error("Missing BIRMAL 5 L pack");
  const request =
    "Hi, I would like a quote for BIRMAL 5 L floor cleaner. My delivery PIN code is ___ and I need ___ cans per month. Please confirm price, stock and delivery.";
  return (
    <div className="bg-brand-canvas">
      <SearchData path="/bulk-floor-cleaner/" />
      <section className="mx-auto max-w-6xl grid items-center md:grid-cols-[1.5fr_1fr] gap-8 px-5 py-12 sm:px-8 sm:py-16">
        <div className="intro space-y-5">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-emerald">
            Birrumalae Pharma · Mallapur, Hyderabad
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Bulk floor cleaner for offices and apartments
          </h1>
          <p className="text-brand-pine-muted leading-relaxed">
            Our Hyderabad team supplies BIRMAL concentrated pine floor cleaner in 5 litre cans. For
            a quote, send your monthly quantity and delivery PIN code. We’ll confirm availability,
            freight and lead time before you order.
          </p>
          <p className="font-bold">
            5 L can · MRP ₹{can.mrp.toLocaleString("en-IN")} including taxes
          </p>
          <div className="flex gap-5 flex-wrap items-center">
            <a
              href={
                "mailto:" +
                BRAND_CONFIG.contacts.corporateEmail +
                "?subject=BIRMAL%205L%20quote&body=" +
                encodeURIComponent(request)
              }
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine text-white font-bold px-6 py-3"
            >
              <Mail size={18} /> Request a 5 L quote
            </a>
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
      <section className="border-y border-brand-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-5">
          <h2 className="font-display text-3xl font-bold">How many cans do you need each month?</h2>
          <p className="text-brand-pine-muted max-w-3xl leading-relaxed">
            Count how many 5 litre buckets your team mixes each day. At 15 ml per bucket, one can
            covers {can.bucketsCount} full buckets. These estimates assume 30 cleaning days and
            round up to whole cans.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[5, 10, 20].map((buckets) => {
              const ml = buckets * 30 * 15;
              const cans = Math.ceil(ml / can.volumeMl);
              return (
                <div key={buckets} className="rounded-2xl bg-brand-sand p-6 space-y-2">
                  <h3 className="font-semibold">{buckets} buckets a day</h3>
                  <p className="font-display text-3xl font-bold text-brand-emerald">
                    {cans} {cans === 1 ? "can" : "cans"}
                  </p>
                  <p className="text-sm text-brand-pine-muted">
                    {buckets * 30} buckets use {ml / 1000} L of concentrate.
                  </p>
                </div>
              );
            })}
          </div>
          <Link href="/products/#how-to-use" className="inline-flex gap-2 items-center font-bold">
            See how to mix BIRMAL <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-4">
        <h2 className="font-display text-3xl font-bold">Buying for a retail shop?</h2>
        <p className="text-brand-pine-muted max-w-3xl leading-relaxed">
          For resale, tell us your shop name, town and preferred mix of 200 ml, 500 ml, 1 L and 5 L
          packs. Ask our team about carton quantities, minimum orders and distributor terms for your
          area.
        </p>
        <Link className="inline-flex gap-2 items-center font-bold" href="/contact/#dealership">
          Contact the sales team <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
