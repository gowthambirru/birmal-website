import type { ProductSize } from "@/config/brand";

export const doseMl = 15;
export const maxBuckets = 10000;

export function monthlyUsage(buckets: string, days: string, pack: ProductSize) {
  if (!/^[1-9]\d{0,4}$/.test(buckets) || !/^[1-9]\d?$/.test(days)) return null;
  if (Number(buckets) > maxBuckets || Number(days) > 31) return null;
  const total = Number(buckets) * Number(days);
  const ml = total * doseMl;
  const cans = Math.ceil(ml / pack.volumeMl);
  return { total, litres: ml / 1000, cans };
}

export function bucketCost(pack: ProductSize) {
  return (pack.mrp / Math.floor(pack.volumeMl / doseMl)).toFixed(2);
}
