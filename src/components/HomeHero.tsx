"use client";

import { useRef, useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { BuyPrompt } from "./BuyPrompt";
import { PointerStage } from "./PointerStage";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";

const packs = BRAND_CONFIG.products;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const defaultPack = Math.max(
  0,
  packs.findIndex((item) => item.id === "1l"),
);

export function HomeHero() {
  const [index, setIndex] = useState(defaultPack);
  const [preloadPacks, setPreloadPacks] = useState(false);
  const pack = packs[index];
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);

  function step(direction: number) {
    setPreloadPacks(true);
    setIndex((current) => (current + direction + packs.length) % packs.length);
  }

  return (
    <>
      <PointerStage
        as="section"
        className="pine-hero relative isolate overflow-hidden bg-brand-pine-deep text-white"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="hero-copy relative z-10">
            <p className="intro flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] uppercase text-brand-lime">
              <span className="w-8 h-0.5 bg-current" /> Birmal floor cleaner
            </p>
            <h1 className="intro mt-5 font-extrabold tracking-[-0.058em] leading-[1.08]">
              Just two caps.
              <br />
              <span className="text-brand-lime">That&apos;s Birmal power.</span>
            </h1>
            <p className="intro mt-5 text-pretty max-w-md text-white/90 text-base sm:text-lg leading-relaxed">
              Mix two caps of Birmal concentrate with five litres of water to mop marble, granite
              and tiles.
            </p>
            <div className="intro flex flex-wrap items-center gap-3 min-[360px]:gap-5 sm:gap-8 mt-7 sm:mt-9 text-xs min-[360px]:text-sm font-bold">
              <PointerStage as="span" className="magnetic inline-flex">
                <Link
                  href={`/products/?size=${pack.id}#packs`}
                  className="btn-interactive inline-flex items-center gap-3 rounded-full bg-brand-lime text-brand-pine-deep hover:bg-white px-4 min-[360px]:px-5 sm:px-7 min-h-12 sm:min-h-14"
                >
                  Explore packs <ArrowRight size={18} />
                </Link>
              </PointerStage>
              <a
                href="#films"
                className="watch-link flex items-center gap-2 min-h-12 hover:text-brand-lime transition-colors"
              >
                <span className="grid place-items-center size-8 rounded-full border border-current">
                  <Play size={13} fill="currentColor" />
                </span>
                Watch ads
              </a>
            </div>
          </div>
        </div>
        <div
          className="pine-studio"
          onPointerEnter={() => setPreloadPacks(true)}
          onFocus={() => setPreloadPacks(true)}
        >
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={`${basePath}/images/pine-studio-mobile.webp`}
            />
            <Image
              src="/images/pine-studio.webp"
              alt=""
              loading="eager"
              fill
              sizes="65vw"
              className="object-cover"
            />
          </picture>
          <div className="hero-pack">
            <div className="pine-halo" aria-hidden="true" />
            <div className="floor-ripple" aria-hidden="true" />
            <button
              type="button"
              aria-label={`${pack.name}. Show next pack`}
              className="pack-cycle"
              onPointerDown={(event) => {
                swiped.current = false;
                if (event.isPrimary) {
                  swipeStart.current = event.clientX;
                  event.currentTarget.setPointerCapture(event.pointerId);
                }
              }}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
              onPointerUp={(event) => {
                if (!event.isPrimary || swipeStart.current === null) return;
                const distance = event.clientX - swipeStart.current;
                swipeStart.current = null;
                if (Math.abs(distance) > 40) {
                  swiped.current = true;
                  step(distance < 0 ? 1 : -1);
                }
              }}
              onClick={(event) => {
                if (!swiped.current || event.detail === 0) step(1);
                swiped.current = false;
              }}
            >
              <span className="bottle-tilt">
                <span className="bottle-float">
                  {(preloadPacks ? packs : [pack]).map((item) => (
                    <Image
                      key={item.id}
                      src={item.cutoutImage}
                      alt={item.name}
                      aria-hidden={item !== pack}
                      data-size={item.id}
                      className="studio-bottle"
                      fill
                      sizes="(max-width: 767px) 145px, 260px"
                      priority={item.id === "1l"}
                      draggable={false}
                    />
                  ))}
                  <span className="bottle-glint" aria-hidden="true" />
                </span>
              </span>
              <span className="fresh-burst" key={pack.id} aria-hidden="true">
                <svg
                  className="pine-trail"
                  viewBox="0 0 400 400"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    pathLength="100"
                    d="M128 81 C-90 170 85 235 330 136 C421 98 390 70 281 86"
                  />
                  <path
                    pathLength="100"
                    d="M272 206 C493 155 382 318 112 324 C-25 327 7 283 117 249"
                  />
                </svg>
                <span className="pine-drops">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            </button>
          </div>
          <div className="pack-controls" role="group" aria-label="Featured pack size">
            <button type="button" aria-label="Previous pack" onClick={() => step(-1)}>
              <ChevronLeft size={18} />
            </button>
            <span aria-live="polite" aria-atomic="true">
              {pack.volume}
            </span>
            <button type="button" aria-label="Next pack" onClick={() => step(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </PointerStage>
      <BuyPrompt pack={pack} onSelect={setIndex} />
    </>
  );
}
