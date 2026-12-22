"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { BRAND_CONFIG, type ProductSize } from "@/config/brand";

const sessionKey = "birmal-buy-prompt";
let shown = false;

export function BuyPrompt({
  pack,
  onSelect,
}: {
  pack: ProductSize;
  onSelect: (index: number) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (shown || location.hash) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // Fall back to the module flag across client navigations.
    }
    const timer = window.setTimeout(() => {
      // Never interrupt a deep link, keyboard navigation or another dialog.
      if (scrollY > 10 || location.hash || document.activeElement !== document.body) return;
      shown = true;
      setOpen(true);
      try {
        sessionStorage.setItem(sessionKey, "1");
      } catch {
        // Storage is optional.
      }
    }, 2600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="buy-overlay fixed inset-0 z-50 bg-brand-pine-deep/70" />
        <Dialog.Content
          className="buy-prompt"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            document
              .querySelector<HTMLButtonElement>(".pack-cycle")
              ?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Close
            aria-label="Close promotion"
            className="absolute top-3 right-3 z-10 grid place-items-center size-11 bg-white rounded-full text-brand-pine hover:bg-brand-pine hover:text-white"
          >
            <X size={20} />
          </Dialog.Close>
          <div className="buy-art">
            <Image
              key={pack.id}
              src={pack.cutoutImage}
              alt=""
              width={420}
              height={900}
              loading="eager"
            />
          </div>
          <div className="buy-details">
            <p className="text-brand-lime uppercase tracking-[.16em] text-xs font-extrabold">
              Pine floor cleaner
            </p>
            <Dialog.Title className="font-extrabold tracking-[-.055em] leading-[1.04]">
              Bring home <span className="text-brand-lime">Birmal.</span>
            </Dialog.Title>
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Choose a pack">
              {BRAND_CONFIG.products.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === pack.id}
                  onClick={() => onSelect(index)}
                  className="rounded-xl border border-white/35 text-xs font-bold min-h-11 hover:border-brand-lime aria-pressed:bg-white aria-pressed:text-brand-pine"
                >
                  {item.volume}
                </button>
              ))}
            </div>
            <Dialog.Description
              aria-live="polite"
              aria-atomic="true"
              className="text-2xl font-extrabold"
            >
              <span className="sr-only">{pack.volume}</span>
              <span className="text-xs text-white/80 mr-1">MRP</span> ₹
              {pack.mrp.toLocaleString("en-IN")}
            </Dialog.Description>
            <div className="flex gap-5 items-center font-bold text-sm">
              <Link
                href={`/contact/?type=purchase&size=${pack.id}#enquiry`}
                className="btn-interactive inline-flex items-center justify-center min-h-12 flex-1 gap-3 rounded-full bg-brand-lime text-brand-pine-deep hover:bg-white"
              >
                Buy now <ArrowRight size={17} />
              </Link>
              <Link
                href="/where-to-buy/"
                className="py-3 underline underline-offset-4 hover:text-brand-lime"
              >
                Find stores
              </Link>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
