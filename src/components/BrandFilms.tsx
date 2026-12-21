"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PointerStage } from "./PointerStage";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";

const films = [
  { id: "family", title: "Family and Pets", duration: "0:21" },
  { id: "guests", title: "Unexpected Guests", duration: "0:16" },
  { id: "kirana", title: "Kirana Store", duration: "0:24" },
  { id: "chicken", title: "Chicken Shop", duration: "0:23" },
];

const filmPath = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/films`;

export function BrandFilms() {
  const [selected, setSelected] = useState<(typeof films)[number] | null>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = grid.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add("films-visible");
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="films" aria-labelledby="films-title" className="border-b border-brand-border bg-brand-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 id="films-title" className="text-xl min-[360px]:text-[1.65rem] sm:text-4xl font-extrabold tracking-[-0.05em]">
            Birmal on screen
          </h2>
          <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.13em] text-brand-emerald">
            Telugu ads
          </span>
        </div>
        <div ref={grid} className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-6">
          {films.map((film) => (
            <a
              key={film.id}
              href={`${filmPath}/${film.id}.mp4`}
              aria-label={`Play ${film.title}, ${film.duration.slice(-2)} seconds, Telugu`}
              aria-haspopup="dialog"
              className="group rounded-xl focus-visible:outline-offset-4 focus-visible:outline-brand-emerald"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                trigger.current = event.currentTarget;
                setSelected(film);
              }}
            >
              <PointerStage className="film-still relative">
                <div className="film-cover relative overflow-hidden rounded-xl sm:rounded-2xl bg-brand-pine-deep"
                  style={{ "--scenes": `url("${filmPath}/${film.id}-scenes.webp")` } as CSSProperties}>
                  <Image src={`/films/${film.id}.webp`} alt="" width={800} height={450}
                    className="w-full aspect-video motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  <span className="film-scenes" aria-hidden="true" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <span className="film-play absolute bottom-2 left-2 sm:bottom-4 sm:left-4 grid place-items-center rounded-full size-8 sm:size-10 bg-white text-brand-pine-deep transition-colors group-hover:bg-brand-lime">
                    <Play size={15} className="ml-0.5" fill="currentColor" />
                  </span>
                  <span className="absolute bottom-2 right-2 sm:right-4 sm:bottom-4 rounded-md bg-black/75 px-2 py-1 text-[11px] leading-none font-bold tabular-nums text-white">
                    {film.duration}
                  </span>
                </div>
              </PointerStage>
              <h3 className="mt-3 text-sm sm:text-lg font-bold tracking-tight group-hover:text-brand-emerald">{film.title}</h3>
            </a>
          ))}
        </div>
      </div>

      <Dialog.Root open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && (
          <Dialog.Portal>
            <Dialog.Overlay className="fixed z-50 inset-0 bg-black/85" />
            <Dialog.Content
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                trigger.current?.focus({ preventScroll: true });
              }}
              className="film-dialog fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-brand-pine-deep text-white"
            >
              <div className="flex items-center justify-between pl-5 pr-2 py-1">
                <Dialog.Title className="font-bold">{selected.title}</Dialog.Title>
                <Dialog.Close aria-label="Close film" className="grid place-items-center size-11 rounded-full hover:text-brand-lime">
                  <X size={21} />
                </Dialog.Close>
              </div>
              <video
                aria-label={`${selected.title} in Telugu`}
                src={`${filmPath}/${selected.id}.mp4`}
                poster={`${filmPath}/${selected.id}.webp`}
                className="block w-full aspect-video bg-black"
                controls autoPlay playsInline
              >
                <track kind="captions" srcLang="te" label="Telugu" src={`${filmPath}/${selected.id}.vtt`} />
              </video>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  );
}
