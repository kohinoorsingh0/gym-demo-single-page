"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reviews } from "@/data/site";
import { config } from "@/config";
import { FadeUp, SectionHeading, Counter } from "@/components/Reveal";
import { Stars } from "@/components/Icons";

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Restart the 5s timer on every slide change (manual dot click included),
  // so a review the user just picked never flips away a second later.
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, [paused, idx]);

  const r = reviews[idx];

  return (
    <section id="reviews" className="bg-ink-soft py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow="What members say"
          title={<>Real <span className="text-lime">stories.</span></>}
        />
        <FadeUp className="mt-6 flex items-center justify-center gap-3" delay={0.1}>
          <span className="font-display text-5xl font-black text-paper">
            <Counter to={config.rating} decimals={1} />
          </span>
          <span className="text-left">
            <Stars className="h-5 w-5" />
            <span className="mt-1 block text-sm font-semibold text-ash">Based on 300+ member reviews</span>
          </span>
        </FadeUp>

        <div
          className="relative mt-8 min-h-[220px] sm:min-h-[180px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-ink-line bg-ink-card p-7 sm:p-9"
            >
              <Stars className="h-5 w-5" />
              <blockquote className="mt-4 text-lg leading-relaxed font-medium text-paper sm:text-xl">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-5">
                <span className="font-display text-base font-black text-paper">{r.name}</span>
                <span className="ml-2 text-sm font-semibold text-lime">{r.detail}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIdx((i) => (i - 1 + reviews.length) % reviews.length)}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-paper transition hover:border-lime hover:text-lime"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show review ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === idx ? "w-8 bg-lime" : "w-2.5 bg-paper/25 hover:bg-paper/50"}`}
            />
          ))}
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % reviews.length)}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-paper transition hover:border-lime hover:text-lime"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
