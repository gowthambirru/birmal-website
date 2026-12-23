"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { origin } from "@/lib/seo";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Download, Eye, X, ChevronLeft, ChevronRight, PhoneCall, Share2 } from "lucide-react";

const CATALOGUE_PAGES = [
  {
    pageNumber: 1,
    title: "The BIRMAL range",
    subtitle: "200 ml to 5 L",
    description:
      "See the four sizes of concentrated pine floor cleaner for marble, granite and tiles.",
    previewSrc: "/catalogue/previews/page_1.webp?v=200ml-2",
  },
  {
    pageNumber: 2,
    title: "Choose your bottle",
    subtitle: "200 ml · 500 ml · 1 L",
    description:
      "Compare home packs by MRP and how many days each one lasts at your usual mopping rate.",
    previewSrc: "/catalogue/previews/page_2.webp?v=200ml-2",
  },
  {
    pageNumber: 3,
    title: "Bulk packs and prices",
    subtitle: "5 L · ₹1,450 MRP",
    description:
      "Compare all four pack sizes by price and cost per bucket, including the 5 L can for housekeeping teams.",
    previewSrc: "/catalogue/previews/page_3.webp",
  },
  {
    pageNumber: 4,
    title: "How to use and order",
    subtitle: "15 ml in 5 litres of water",
    description:
      "Follow the three mixing and mopping steps, then scan the contact QR code to ask about an order.",
    previewSrc: "/catalogue/previews/page_4.webp",
  },
];

export default function CataloguePage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const pdfUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/catalogue/birmal-product-catalogue-2026.pdf?v=200ml-2`;

  const selectedPage = selectedIndex !== null ? CATALOGUE_PAGES[selectedIndex] : null;

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="OFFICIAL 2026 BROCHURE"
        title="BIRMAL Floor Cleaner Catalogue"
        description="Compare prices and cost per bucket, see how to mix BIRMAL and share the four-page catalogue with your family or housekeeping team."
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
            href={`https://wa.me/?text=${encodeURIComponent("BIRMAL floor cleaner catalogue and price list " + origin + "/catalogue/")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-pine text-white text-xs font-bold uppercase tracking-wider"
          >
            <Share2 className="w-4 h-4" />
            Share on WhatsApp
          </a>
          <a
            href={`tel:${BRAND_CONFIG.contacts.primaryPhone.replaceAll(" ", "")}`}
            className="btn-interactive inline-flex items-center gap-2 px-6 min-h-[48px] rounded-full bg-white hover:bg-brand-sage text-brand-pine border border-brand-border text-xs font-bold uppercase tracking-wider"
          >
            <PhoneCall className="w-4 h-4 text-brand-emerald" />
            <span>{BRAND_CONFIG.contacts.primaryPhone}</span>
          </a>
        </div>
      </PageHeroBanner>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATALOGUE_PAGES.map((pg, idx) => (
            <button
              key={pg.pageNumber}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group text-left bg-white rounded-3xl border border-brand-border overflow-hidden shadow-soft hover:border-brand-emerald/45 hover:-translate-y-1 transition-all duration-200 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
            >
              <div className="relative aspect-[210/297] w-full bg-brand-sand overflow-hidden border-b border-brand-border">
                <Image
                  src={pg.previewSrc}
                  alt={`Catalogue Page ${pg.pageNumber}: ${pg.title}`}
                  width={750}
                  height={1061}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-contain"
                />

                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-brand-pine flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <span className="text-[11px] font-extrabold text-brand-emerald block">
                  0{pg.pageNumber} &nbsp; / &nbsp; {pg.subtitle}
                </span>
                <h2 className="text-base font-extrabold text-brand-pine">{pg.title}</h2>
                <p className="text-xs text-brand-pine-muted leading-relaxed">{pg.description}</p>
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
              className="max-h-[95dvh] overflow-y-auto fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[94vw] max-w-4xl bg-white rounded-3xl border border-brand-border shadow-2xl focus:outline-none"
            >
              {selectedPage && selectedIndex !== null && (
                <div>
                  <div className="flex items-center justify-between px-3 sm:px-6 py-3 border-b border-brand-border gap-2">
                    <div>
                      <Dialog.Title className="font-display text-sm sm:text-lg font-bold text-brand-pine">
                        Page 0{selectedPage.pageNumber}: {selectedPage.title}
                      </Dialog.Title>
                      <p className="text-xs text-brand-pine-muted">{selectedPage.subtitle}</p>
                    </div>
                    <div className="flex items-center shrink-0 gap-1 sm:gap-2">
                      <button
                        type="button"
                        aria-label="Previous page"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + CATALOGUE_PAGES.length) % CATALOGUE_PAGES.length,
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
                  <div className="bg-brand-sand/50 p-2 sm:p-4 flex items-center justify-center">
                    <Image
                      src={selectedPage.previewSrc}
                      alt={selectedPage.title}
                      width={900}
                      height={1273}
                      className="max-h-[75dvh] w-auto object-contain shadow-soft"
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
