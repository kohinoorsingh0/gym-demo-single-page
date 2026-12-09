"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { config } from "@/config";
import { Counter } from "@/components/Reveal";
import { StarIcon } from "@/components/Icons";

/**
 * Hero — entrance animation plays ONCE (viewport once / animate on mount
 * only). Text is fully opaque on load: initial states animate from
 * opacity 0 but complete within ~1s and never replay on navigation.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-16">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:items-center md:pt-16 md:pb-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }}
        >
          <motion.span
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] text-lime uppercase"
          >
            Karnal, Haryana
          </motion.span>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-6xl leading-[0.95] font-normal tracking-wide text-paper uppercase sm:text-7xl md:text-8xl"
          >
            Stronger
            <span className="block text-lime">Every Day.</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#d4d4d4] sm:text-lg"
          >
            {config.heroSub}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#trial"
              className="flex min-h-12 items-center rounded-[10px] bg-lime px-6 text-base font-black text-black transition hover:bg-[#d8ff5c]"
            >
              Book Free Trial
            </a>
            <a
              href="#plans"
              className="flex min-h-12 items-center rounded-[10px] border border-white/40 px-6 text-base font-bold text-paper transition hover:border-lime hover:text-lime"
            >
              See Plans
            </a>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-2xl border border-ink-line bg-ink-card px-4 py-3">
              <StarIcon className="h-5 w-5 text-lime" />
              <span className="text-sm font-bold text-paper">
                <Counter to={config.rating} decimals={1} /> rating · <Counter to={config.reviewsCount} suffix="+" /> members
              </span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl border border-ink-line bg-ink-card px-4 py-3">
              <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="text-sm font-bold text-paper">Live — batches running today</span>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-ink-line">
            <Image
              src={config.heroImage}
              alt="Man deadlifting at IronFit Gym, Karnal"
              width={1280}
              height={853}
              priority
              className="h-[320px] w-full object-cover sm:h-[420px] md:h-[520px]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
