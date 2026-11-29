"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "@/config/brand";
import { Phone, MessageCircle, Menu, X, ArrowRight } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const normalizePath = (p: string | null) => {
    if (!p) return "/";
    const stripped = p.replace(/\/+$/, "");
    return stripped === "" ? "/" : stripped;
  };
  const currentPath = normalizePath(pathname);

  const navLinks = [
    { href: "/#why-birmal", label: "Formula", match: "/#why-birmal" },
    { href: "/products/", label: "Packs", match: "/products" },
    { href: "/#how-to-use", label: "How to Use", match: "/#how-to-use" },
    { href: "/about/", label: "About", match: "/about" },
    { href: "/faq/", label: "FAQ", match: "/faq" },
  ];

  const drawerLinks = [
    { href: "/", label: "Home" },
    { href: "/products/", label: "Packs & Prices" },
    { href: "/catalogue/", label: "2026 Price Catalogue" },
    { href: "/about/", label: "About Birrumalae Pharma" },
    { href: "/gallery/", label: "Product Gallery" },
    { href: "/where-to-buy/", label: "Where to Buy" },
    { href: "/faq/", label: "FAQ" },
    { href: "/contact/", label: "Contact & Dealership" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-3 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 border transition-all duration-300 ${
            isScrolled
              ? "bg-white/95 backdrop-blur-md border-brand-border shadow-nav"
              : "bg-white/90 backdrop-blur-md border-black/[0.06] shadow-soft"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 min-h-[44px] pr-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-full"
          >
            <Image
              src="/images/birmal-logo-cutout.webp"
              alt="BIRMAL Concentrated Floor Cleaner"
              width={116}
              height={77}
              priority
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Center Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.match !== "/#why-birmal" &&
                link.match !== "/#how-to-use" &&
                (currentPath === link.match || currentPath.startsWith(`${link.match}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-[-0.01em] transition-colors py-2 ${
                    isActive
                      ? "text-brand-emerald"
                      : "text-brand-pine hover:text-brand-emerald"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/contact/"
              className="hidden sm:inline-flex items-center justify-center px-4 min-h-[44px] text-xs font-bold uppercase tracking-wider text-brand-pine hover:text-brand-emerald transition-colors"
            >
              Contact
            </Link>

            <Link
              href="/where-to-buy/"
              className="btn-interactive inline-flex items-center justify-center gap-1.5 px-5 sm:px-6 min-h-[44px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill hover:shadow-pill-hover"
            >
              <span>Buy Birmal</span>
            </Link>

            {/* Mobile Drawer Trigger (Radix Dialog) */}
            <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-sand/80 hover:bg-brand-sage text-brand-pine border border-brand-border transition-colors"
                >
                  <Menu className="w-5 h-5" strokeWidth={2} />
                </button>
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-pine/30 backdrop-blur-sm" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-brand-canvas border-l border-brand-border shadow-2xl flex flex-col focus:outline-none"
                >
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                    className="flex flex-col h-full"
                  >
                    <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border bg-white">
                      <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>
                      <Image
                        src="/images/birmal-logo-cutout.webp"
                        alt="BIRMAL"
                        width={100}
                        height={66}
                        className="h-9 w-auto object-contain"
                      />
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close menu"
                          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-sand text-brand-pine border border-brand-border hover:bg-brand-sage transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-1.5">
                      {drawerLinks.map((item) => {
                        const target = normalizePath(item.href);
                        const isActive = currentPath === target;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between px-4 min-h-[48px] rounded-2xl text-sm font-bold transition-colors ${
                              isActive
                                ? "bg-brand-sage text-brand-emerald border border-brand-emerald/20"
                                : "text-brand-pine hover:bg-brand-sand/80"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="w-4 h-4 opacity-50" />
                          </Link>
                        );
                      })}
                    </div>

                    {/* Quick Tap Call & WhatsApp Actions */}
                    <div className="p-5 bg-white border-t border-brand-border space-y-2.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={`tel:${BRAND_CONFIG.contacts.primaryPhone}`}
                          className="btn-interactive inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-brand-sand border border-brand-border text-brand-pine text-xs font-extrabold uppercase tracking-wider"
                        >
                          <Phone className="w-4 h-4 text-brand-emerald" />
                          <span>Call Us</span>
                        </a>
                        <a
                          href={BRAND_CONFIG.marketplace.whatsappOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-interactive inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-brand-emerald text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                      <p className="text-[11px] text-center text-brand-pine-muted">
                        Customer Care: {BRAND_CONFIG.contacts.primaryPhone}
                      </p>
                    </div>
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </nav>
      </div>
    </header>
  );
}
