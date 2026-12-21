import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export function HomeHero() {
  return (
    <section className="pine-hero relative isolate overflow-hidden bg-brand-pine-deep text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="hero-copy relative z-10">
          <p className="intro flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] uppercase text-brand-lime">
            <span className="w-8 h-0.5 bg-current" /> Birmal floor cleaner
          </p>
          <h1 className="intro mt-5 font-extrabold tracking-[-0.058em] leading-[1.08]">
            Pine floor care<br />
            <span className="text-brand-lime">from Hyderabad.</span>
          </h1>
          <p className="intro mt-5 text-pretty max-w-md text-white/90 text-base sm:text-lg leading-relaxed">
            Mix two caps of Birmal concentrate with five litres of water to mop marble, granite and tiles.
          </p>
          <div className="intro flex flex-wrap items-center gap-3 min-[360px]:gap-5 sm:gap-8 mt-7 sm:mt-9 text-xs min-[360px]:text-sm font-bold">
            <Link href="/products/" className="btn-interactive inline-flex items-center gap-3 rounded-full bg-brand-lime text-brand-pine-deep hover:bg-white px-4 min-[360px]:px-5 sm:px-7 min-h-12 sm:min-h-14">
              Explore packs <ArrowRight size={18} />
            </Link>
            <a href="#films" className="flex items-center gap-2 min-h-12 hover:text-brand-lime transition-colors">
              <span className="grid place-items-center size-8 rounded-full border border-current">
                <Play size={13} fill="currentColor" />
              </span>
              Watch ads
            </a>
          </div>
        </div>
      </div>
      <div className="pine-studio">
        <Image src="/images/pine-studio.webp" alt="" priority fill sizes="(max-width: 767px) 100vw, 65vw" className="object-cover" />
        <div className="hero-pack">
          <Image
            src="/images/products/bottle-1l-cutout.webp"
            alt="BIRMAL 1 litre concentrated pine floor cleaner"
            width={298}
            height={770}
            priority
            className="relative h-full w-auto"
          />
        </div>
      </div>
    </section>
  );
}
