"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ProductSize } from "@/config/brand";
import { maxBuckets, monthlyUsage } from "@/lib/usage";

export function BulkCalculator({ pack }: { pack: ProductSize }) {
  const [buckets, setBuckets] = useState("10");
  const [days, setDays] = useState("30");
  const usage = monthlyUsage(buckets, days, pack);
  const field = "w-full rounded-xl bg-white border border-brand-border mt-2 px-4 py-3 font-bold text-lg text-brand-pine";
  return (
    <div className="grid md:grid-cols-2 gap-5 items-stretch">
      <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4 text-sm font-semibold">
          <label>
            5 L buckets per day
            <input className={field} type="number" inputMode="numeric" min={1} max={maxBuckets}
              value={buckets} onChange={(e) => setBuckets(e.target.value)} />
          </label>
          <label>
            Cleaning days per month
            <input className={field} type="number" inputMode="numeric" min={1} max={31}
              value={days} onChange={(e) => setDays(e.target.value)} />
          </label>
        </div>
        <p className="text-sm leading-relaxed text-brand-pine-muted">
          Count each refill. If you mix one bucket before opening and another after closing,
          enter 2 buckets a day.
        </p>
        <Link href="/products/#pack-comparison" className="inline-flex font-bold underline underline-offset-4">
          Compare smaller bottles
        </Link>
      </div>
      <div className="bg-brand-pine text-white rounded-2xl p-5 sm:p-7 flex flex-col items-start gap-5 justify-center">
        <div role="status" aria-atomic="true">
          {usage ? (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-lime">Monthly estimate</p>
              <p className="text-3xl font-display font-bold mt-2">{usage.litres} L of concentrate</p>
              <p className="mt-2 text-white/90">
                {usage.total.toLocaleString("en-IN")} {usage.total === 1 ? "bucket" : "buckets"} · {usage.cans} × 5 L {usage.cans === 1 ? "can" : "cans"} if starting with no stock
              </p>
            </>
          ) : (
            <p>Enter whole numbers from 1 to {maxBuckets.toLocaleString("en-IN")} buckets and 1 to 31 days.</p>
          )}
        </div>
        {usage && (
          <Link
            href={`/contact/?type=wholesale&size=${pack.id}&buckets=${buckets}&days=${days}#enquiry`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-lime text-brand-pine-deep font-bold px-5 py-3"
          >
            Get a quote for this amount <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}
