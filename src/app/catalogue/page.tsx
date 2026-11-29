"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Download, Eye, X, ChevronLeft, ChevronRight, PhoneCall } from "lucide-react";

const CATALOGUE_PAGES = [
  {
    pageNumber: 1,
    title: "Official Cover & Pack Lineup",
    subtitle: "200 ml • 500 ml • 1 Litre • 5 Litres",
    previewSrc: "/catalogue/previews/page_1.webp",
    description:
      "Product range cover with Birrumalae Pharma details and full bottle lineup.",
  },
  {
    pageNumber: 2,
    title: "Formulation & Mopping Guide",
    subtitle: "Natural Pine Oil, Neutral pH 7.0 & 3-Step Usage",
    previewSrc: "/catalogue/previews/page_2.webp",
    description:
      "Stone-safe neutral pH details, bucket yield cost, and daily usage routine.",
  },
  {
    pageNumber: 3,
    title: "Consumer Retail Packs & MRPs",
    subtitle: "200 ml (₹70) • 500 ml (₹170) • 1 Litre (₹330)",
    previewSrc: "/catalogue/previews/page_3.webp",
    description:
      "Consumer pack specifications, solution yields, retailer landing rates, and MRPs.",
  },
  {
    pageNumber: 4,
    title: "5L Bulk Pack, Retailer Rates & Contacts",
    subtitle: "09-Nov-2026 Price List, Carton Specs & Desk",
    previewSrc: "/catalogue/previews/page_4.webp",
    description:
      "5L commercial jerry can details, 18% GST trade price card, and verified contacts.",
  },
];

export default function CataloguePage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const pdfUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/catalogue/birmal-product-catalogue-2026.pdf`;

  const selectedPage =
    selectedIndex !== null ? CATALOGUE_PAGES[selectedIndex] : null;

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="OFFICIAL 2026 BROCHURE"
        title="BIRMAL Product & Trade Catalogue"
        description="Preview all four brochure pages online or download the printable PDF with verified 09-Nov-2026 MRPs and retailer margins."
      >
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={pdfUrl}
            download="BIRMAL-Floor-Cleaner-Official-Catalogue-2026.pdf"
            className="btn-interactive inline-flex items-center gap-2 px-7 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
          >
            <Download className="w-4 h-4" />
            <span>Download Full PDF</span>
          </a>
          <a
            href={`tel:${BRAND_CONFIG.contacts.primaryPhone}`}
            className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[48px] rounded-full bg-white hover:bg-brand-sage text-brand-pine border border-brand-border text-xs font-bold uppercase tracking-wider"
          >
            <PhoneCall className="w-4 h-4 text-brand-emerald" />
            <span>{BRAND_CONFIG.contacts.primaryPhone}</span>
          </a>
        </div>
      </PageHeroBanner>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATALOGUE_PAGES.map((pg, idx) => (
            <button
              key={pg.pageNumber}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group text-left bg-white rounded-3xl border border-brand-border overflow-hidden shadow-soft hover:border-brand-emerald/45 hover:-translate-y-1 transition-all duration-200 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
            >
              <div className="relative aspect-[3/4] w-full bg-brand-sand overflow-hidden border-b border-brand-border">
                <Image
                  src={pg.previewSrc}
                  alt={`Catalogue Page ${pg.pageNumber}: ${pg.title}`}
                  width={750}
                  height={1000}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-brand-pine text-[11px] font-extrabold shadow-sm">
                  Page 0{pg.pageNumber}
                </span>
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-brand-pine flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <span className="text-[11px] font-extrabold text-brand-emerald block">
                  {pg.subtitle}
                </span>
                <h2 className="text-base font-extrabold text-brand-pine">{pg.title}</h2>
                <p className="text-xs text-brand-pine-muted leading-relaxed">
                  {pg.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Accessible Radix Dialog Catalogue Viewer */}
        <Dialog.Root
          open={selectedPage !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedIndex(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-pine/60 backdrop-blur-sm" />
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[94vw] max-w-4xl bg-white rounded-3xl border border-brand-border shadow-2xl overflow-hidden focus:outline-none"
            >
              {selectedPage && selectedIndex !== null && (
                <div>
                  <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-brand-border gap-4">
                    <div>
                      <Dialog.Title className="font-display text-lg font-bold text-brand-pine">
                        Page 0{selectedPage.pageNumber}: {selectedPage.title}
                      </Dialog.Title>
                      <p className="text-xs text-brand-pine-muted">{selectedPage.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous page"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + CATALOGUE_PAGES.length) % CATALOGUE_PAGES.length
                          )
                        }
                        className="w-10 h-10 rounded-full bg-brand-sand text-brand-pine flex items-center justify-center hover:bg-brand-sage"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next page"
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % CATALOGUE_PAGES.length)
                        }
                        className="w-10 h-10 rounded-full bg-brand-sand text-brand-pine flex items-center justify-center hover:bg-brand-sage"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close catalogue preview"
                          className="w-10 h-10 rounded-full bg-brand-pine text-white flex items-center justify-center hover:bg-brand-emerald"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>
                  <div className="bg-brand-sand/50 p-4 sm:p-6 flex items-center justify-center max-h-[75vh] overflow-y-auto">
                    <Image
                      src={selectedPage.previewSrc}
                      alt={selectedPage.title}
                      width={900}
                      height={1200}
                      className="max-h-[68vh] w-auto object-contain rounded-xl shadow-soft"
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
