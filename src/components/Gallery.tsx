"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { gallery } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CloseIcon } from "@/components/Icons";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((cur) => (cur === null ? cur : (cur + dir + gallery.length) % gallery.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <section id="gallery" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Inside IronFit"
          title={<>A look around <span className="text-lime">the floor.</span></>}
          sub="Strength floor, free weights, cardio corner and classes — tap any photo to view it large."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
          {gallery.slice(0, 4).map((g, i) => (
            <motion.button
              key={g.title}
              type="button"
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.09 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-[16px] border border-ink-line text-left aspect-[16/10]"
              aria-label={`View ${g.title} photo large`}
            >
              <Image
                src={g.photo}
                alt={g.title}
                width={506}
                height={506}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pt-10 pb-3">
                <span className="block font-display text-base font-normal tracking-wide text-paper uppercase sm:text-lg">{g.title}</span>
                <span className="text-xs font-bold text-lime">{g.category}</span>
              </span>
            </motion.button>
          ))}
        </div>
        <FadeUp className="mt-6 text-center" delay={0.1}>
          <button
            type="button"
            onClick={() => setOpen(4)}
            className="inline-flex min-h-12 items-center rounded-[10px] border border-white/30 px-6 text-base font-bold text-paper transition hover:border-lime hover:text-lime"
          >
            View all {gallery.length} photos
          </button>
        </FadeUp>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery[open].title} — large photo`}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink"
            >
              <CloseIcon />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-paper/15 text-paper backdrop-blur hover:bg-paper/30"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              src={gallery[open].photo}
              alt={gallery[open].title}
              width={gallery[open].photo.includes("hero") ? 1536 : 506}
              height={gallery[open].photo.includes("hero") ? 1024 : 506}
              className="max-h-[80vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-paper/15 text-paper backdrop-blur hover:bg-paper/30"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
            </button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-sm font-bold text-paper">
              {gallery[open].title} · {gallery[open].category} · {open + 1} / {gallery.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
