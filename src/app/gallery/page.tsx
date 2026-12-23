"use client";

import { BrandFilms } from "@/components/BrandFilms";
import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { X, Eye } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "packs" | "lifestyle";
  src: string;
  description: string;
  isCutout?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "real-bottles-lineup",
    title: "BIRMAL 200 ml Trial Bottles",
    category: "packs",
    src: "/images/products/birmal-bottles-real.webp?v=200ml-2",
    description: "A closer look at the green cap, clear neck and ribbed base of the 200 ml trial pack.",
  },
  {
    id: "bottle-lineup",
    title: "Complete Pack Family",
    category: "packs",
    src: "/images/products/bottle-lineup.webp?v=200ml-2",
    description: "From 200 ml starter bottles to 5L commercial jerry cans.",
  },
  {
    id: "bottle-1l",
    title: "1 Litre Bestseller Pack (MRP ₹330)",
    category: "packs",
    src: "/images/products/bottle-1l-cutout.webp",
    description: "Flagship household pack making 66+ buckets (330+ litres) of fresh pine solution.",
    isCutout: true,
  },
  {
    id: "bottle-5l",
    title: "5 Litre Commercial Can (MRP ₹1,450)",
    category: "packs",
    src: "/images/products/bottle-5l-cutout.webp",
    description: "Heavy-duty dual-handle container for clinics, schools, offices, and societies.",
    isCutout: true,
  },
  {
    id: "bottle-500ml",
    title: "500 ml Daily Pack (MRP ₹170)",
    category: "packs",
    src: "/images/products/bottle-500ml-cutout.webp",
    description: "Balanced size for daily kitchens and 1–2 BHK floor mopping.",
    isCutout: true,
  },
  {
    id: "bottle-200ml",
    title: "200 ml Trial Bottle (MRP ₹70)",
    category: "packs",
    src: "/images/products/bottle-200ml-cutout.webp?v=200ml-2",
    description: "Handy starter size for bathrooms and first-time home trial.",
    isCutout: true,
  },
  {
    id: "hero-living-mop",
    title: "Daily Marble Mopping",
    category: "lifestyle",
    src: "/images/lifestyle/hero-living-mop.webp",
    description: "Clean, barefoot-safe gloss across sunlit Indian marble floors.",
  },
  {
    id: "indoor-marble",
    title: "Mirror-Clean Living Room",
    category: "lifestyle",
    src: "/images/lifestyle/about-indoor.webp",
    description: "Neutral pH 7.0 lifts grime while protecting natural marble luster.",
  },
  {
    id: "balcony-granite",
    title: "Granite & Outdoor Balconies",
    category: "lifestyle",
    src: "/images/lifestyle/about-balcony.webp",
    description: "Cuts tracked dust and rain residue quickly on stone balconies.",
  },
  {
    id: "faq-splash",
    title: "Natural Pine Freshness",
    category: "lifestyle",
    src: "/images/lifestyle/faq-splash.webp",
    description: "Birmal Pine Fresh concentrate leaves a fresh pine scent after mopping.",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="BRAND & PRODUCT GALLERY"
        title="BIRMAL in Real Homes & Shelves"
        description="Watch our Telugu ads and explore the full range of BIRMAL floor cleaners."
      />

      <BrandFilms />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: "all", label: "All Photos" },
            { id: "packs", label: "Bottle Packs" },
            { id: "lifestyle", label: "Homes & Surfaces" },
          ].map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 min-h-[44px] rounded-full text-xs font-extrabold tracking-wide transition-colors border ${
                  active
                    ? "bg-brand-pine text-white border-brand-pine shadow-sm"
                    : "bg-white text-brand-pine border-brand-border hover:bg-brand-sage"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left bg-white rounded-3xl border border-brand-border overflow-hidden shadow-soft hover:border-brand-emerald/45 hover:-translate-y-1 transition-all duration-200 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${
                  item.isCutout ? "bg-brand-sand/70 p-6 flex items-center justify-center" : "bg-brand-sand"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  width={900}
                  height={675}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={
                    item.isCutout
                      ? "h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      : "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  }
                />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-brand-pine flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5 space-y-1">
                <h2 className="text-base font-extrabold text-brand-pine">{item.title}</h2>
                <p className="text-xs sm:text-sm text-brand-pine-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Radix Dialog Lightbox Modal */}
        <Dialog.Root
          open={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-pine/55 backdrop-blur-sm" />
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-3xl bg-white rounded-3xl border border-brand-border shadow-2xl overflow-hidden focus:outline-none"
            >
              {selectedItem && (
                <div>
                  <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border">
                    <div>
                      <Dialog.Title className="font-display text-lg sm:text-xl font-bold text-brand-pine">
                        {selectedItem.title}
                      </Dialog.Title>
                      <p className="text-xs text-brand-pine-muted mt-0.5">
                        {selectedItem.description}
                      </p>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close preview"
                        className="w-10 h-10 rounded-full bg-brand-sand text-brand-pine flex items-center justify-center hover:bg-brand-sage shrink-0"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="bg-brand-sand/50 p-4 sm:p-6 flex items-center justify-center max-h-[72vh]">
                    <Image
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      width={1200}
                      height={900}
                      className="max-h-[62vh] w-auto object-contain rounded-2xl"
                    />
                  </div>
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </section>
    </div>
  );
}
