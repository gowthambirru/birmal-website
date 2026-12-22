"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { BRAND_CONFIG } from "@/config/brand";
import { Phone, Mail, Menu, X, ArrowRight, Pause, Play } from "lucide-react";

function MotionChoice() {
  return (
    <button type="button" data-motion-toggle="" className="motion-button">
      <span className="motion-on" title="Play animations">
        <Play size={14} aria-hidden />
        <span className="sr-only">Enable animations</span>
      </span>
      <span className="motion-off" title="Pause animations">
        <Pause size={14} aria-hidden />
        <span className="sr-only">Reduce animations</span>
      </span>
    </button>
  );
}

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
    { href: "/#films", label: "Films", match: "/#films" },
    { href: "/about/", label: "About", match: "/about" },
    { href: "/faq/", label: "FAQ", match: "/faq" },
  ];

  const drawerLinks = [
    { href: "/", label: "Home" },
    { href: "/products/", label: "Packs & Prices" },
    { href: "/#how-to-use", label: "How to Use" },
    { href: "/#films", label: "Watch Films" },
    { href: "/catalogue/", label: "2026 Price Catalogue" },
    { href: "/about/", label: "About Birrumalae Pharma" },
    { href: "/gallery/", label: "Product Gallery" },
    { href: "/where-to-buy/", label: "Where to Buy" },
    { href: "/faq/", label: "FAQ" },
    { href: "/contact/", label: "Contact & Dealership" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 bg-brand-pine-deep transition-shadow ${isScrolled ? "shadow-lg" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <nav
          aria-label="Primary Navigation"
          className="flex h-16 sm:h-20 items-center justify-between gap-1 sm:gap-3"
        >
          <Link
            href="/"
            className="group relative z-10 self-start flex justify-center bg-white border-b-[3px] border-brand-lime rounded-b-[35%] px-2 min-[360px]:px-3 sm:px-4 pt-2 pb-3 sm:py-3 focus-visible:outline-brand-lime"
          >
            <Image
              src="/images/birmal-logo-cutout.webp"
              alt="BIRMAL Concentrated Floor Cleaner"
              width={116}
              height={77}
              priority
              className="h-12 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Center Desktop Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const isActive =
                !link.href.includes("#") &&
                (currentPath === link.match || currentPath.startsWith(`${link.match}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-item relative text-sm font-semibold tracking-[-0.01em] transition-colors py-2 ${
                    isActive ? "text-brand-lime" : "text-white hover:text-brand-lime"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-0.5 min-[360px]:gap-2 shrink-0">
            <MotionChoice />
            <Link
              href="/contact/"
              className="hidden sm:inline-flex items-center justify-center px-4 min-h-[44px] text-xs font-bold uppercase tracking-wider text-white hover:text-brand-lime transition-colors"
            >
              Contact
            </Link>

            <Link
              href="/where-to-buy/"
              className="btn-interactive inline-flex items-center justify-center gap-1.5 px-2 min-[360px]:px-4 sm:px-6 min-h-[44px] rounded-full bg-brand-lime hover:bg-white text-brand-pine-deep text-xs font-extrabold uppercase tracking-wider"
            >
              <span>Buy Birmal</span>
            </Link>

            {/* Mobile Drawer Trigger (Radix Dialog) */}
            <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Menu className="w-5 h-5" strokeWidth={2} />
                </button>
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-pine/30 backdrop-blur-sm" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="menu-drawer fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-brand-canvas border-l border-brand-border shadow-2xl flex flex-col focus:outline-none"
                >
                  <div className="flex flex-col h-full">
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

                    {/* Customer care */}
                    <div className="p-5 bg-white border-t border-brand-border space-y-2.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={`tel:${BRAND_CONFIG.contacts.primaryPhone.replaceAll(" ", "")}`}
                          className="btn-interactive inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-brand-sand border border-brand-border text-brand-pine text-xs font-extrabold uppercase tracking-wider"
                        >
                          <Phone className="w-4 h-4 text-brand-emerald" />
                          <span>Call Us</span>
                        </a>
                        <a
                          href={`mailto:${BRAND_CONFIG.contacts.email}`}
                          className="btn-interactive inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-brand-emerald text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Email</span>
                        </a>
                      </div>
                      <p className="text-[11px] text-center text-brand-pine-muted">
                        Customer Care: {BRAND_CONFIG.contacts.primaryPhone}
                      </p>
                    </div>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </nav>
      </div>
    </header>
  );
}
