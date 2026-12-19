import type { Metadata } from "next";

export const origin = "https://birmal.in";
export const pages = {
  "/": {
    label: "BIRMAL",
    title: "BIRMAL | Concentrated Pine Floor Cleaner from Hyderabad",
    description:
      "BIRMAL is a concentrated pine floor cleaner made by Birrumalae Pharma in Hyderabad. Compare 200 ml to 5 L packs for marble, granite and tile floors.",
  },
  "/products/": {
    label: "Floor cleaner packs",
    title: "BIRMAL Floor Cleaner Prices | 200 ml, 500 ml, 1 L & 5 L",
    description:
      "Compare BIRMAL pine floor cleaner pack sizes, maximum retail prices and cost per bucket. Choose a bottle for home use or a 5 L can for housekeeping.",
  },
  "/bulk-floor-cleaner/": {
    label: "Bulk floor cleaner",
    title: "Bulk Floor Cleaner in Hyderabad | BIRMAL 5 L Cans",
    description:
      "Plan your monthly floor cleaner supply for offices, apartments and schools. Ask Birrumalae Pharma in Mallapur, Hyderabad for 5 L quotes and dealer terms.",
  },
  "/catalogue/": {
    label: "Catalogue",
    title: "BIRMAL Floor Cleaner Catalogue & MRP List 2026 | PDF",
    description:
      "View or download the BIRMAL floor cleaner catalogue. See the four bottle sizes, retail prices, mixing instructions and manufacturer contact details.",
  },
  "/about/": {
    label: "About BIRMAL",
    title: "Birrumalae Pharma | BIRMAL Floor Cleaner Manufacturer",
    description:
      "Meet Birrumalae Pharma Private Limited, the manufacturer of BIRMAL concentrated pine floor cleaner in Mallapur, Hyderabad, Telangana.",
  },
  "/where-to-buy/": {
    label: "Where to buy",
    title: "Where to Buy BIRMAL Floor Cleaner | Orders & Stockists",
    description:
      "Contact BIRMAL customer care to check local availability, order a bottle or ask about supply for your store. Compare pack sizes before ordering.",
  },
  "/gallery/": {
    label: "Gallery",
    title: "BIRMAL Floor Cleaner Photos | Bottles, Labels & 5 L Can",
    description:
      "Identify BIRMAL floor cleaner by its bottle, label and green cap. See photos of the 200 ml, 500 ml and 1 L bottles alongside the 5 L can.",
  },
  "/faq/": {
    label: "Frequently asked questions",
    title: "How to Use BIRMAL Floor Cleaner | Dilution & Pack FAQs",
    description:
      "How much BIRMAL goes in a 5 litre bucket? Find the mixing ratio for mopping, answers about marble and granite, pack prices and ordering information.",
  },
  "/contact/": {
    label: "Contact",
    title: "Contact BIRMAL | Birrumalae Pharma, Mallapur, Hyderabad",
    description:
      "Call +91 40 4700 0102 for BIRMAL floor cleaner orders, dealership enquiries and customer care. Find office hours, email and the plant address.",
  },
};

export type SitePath = keyof typeof pages;

export function pageMetadata(path: SitePath): Metadata {
  const { title, description } = pages[path];
  const url = origin + path;
  const image = {
    url: origin + "/images/birmal-floor-cleaner.jpg",
    width: 1200,
    height: 630,
    alt: "BIRMAL concentrated pine floor cleaner in four pack sizes from 200 ml to 5 L",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "BIRMAL",
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
