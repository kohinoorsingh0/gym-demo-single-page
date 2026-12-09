"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { programs, type Program } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CloseIcon, WhatsAppIcon, ClockIcon } from "@/components/Icons";

export default function Programs() {
  const [open, setOpen] = useState<Program | null>(null);

  const close = useCallback(() => setOpen(null), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <section id="programs" className="bg-ink-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Programs"
          title={<>Pick your <span className="text-lime">path.</span></>}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-ink-line bg-ink-card"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={p.image}
                  alt={`${p.name} at ${config.businessName}`}
                  width={506}
                  height={506}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 font-display text-sm tracking-widest text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-paper">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl font-normal tracking-wide text-paper uppercase">{p.name}</h3>
                <div className="mt-3 space-y-1.5 text-sm text-[#d4d4d4]">
                  <p className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4 text-lime" /> {p.duration} · Coach {p.coach}
                  </p>
                  <p>Batch: {p.batch}</p>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-bold text-ash">
                    <span>Intensity</span>
                    <span className="text-paper">{p.intensity}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-line">
                    <motion.div
                      className="h-full rounded-full bg-lime"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.intensity}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <p className="text-sm text-ash">
                    From <span className="font-display text-xl tracking-wide text-lime">{p.fromPrice}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(p)}
                    className="flex min-h-11 items-center rounded-[10px] border border-white/30 px-4 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
                  >
                    View details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <FadeUp className="mt-8 text-center" delay={0.1}>
          <a href="#programs" className="inline-flex min-h-12 items-center rounded-[10px] border border-white/30 px-6 text-base font-bold text-paper transition hover:border-lime hover:text-lime">
            View all programs
          </a>
        </FadeUp>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/85 p-4 sm:items-center"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`${open.name} — program details`}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-ink-line bg-ink-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <Image
                  src={open.image}
                  alt={`${open.name} at ${config.businessName}`}
                  width={506}
                  height={506}
                  className="h-60 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close program details"
                  className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-paper"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-[0.22em] text-lime uppercase">{open.category}</p>
                <h3 className="mt-1 font-display text-3xl font-normal tracking-wide text-paper uppercase">{open.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#d4d4d4]">{open.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    `${open.duration}`,
                    `Intensity ${open.intensity}%`,
                    `Coach ${open.coach}`,
                    `Batch ${open.batch}`,
                  ].map((chip) => (
                    <span key={chip} className="rounded-full border border-ink-line bg-ink-soft px-3 py-1.5 text-xs font-bold text-paper">
                      {chip}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm text-ash">
                  From <span className="font-display text-xl tracking-wide text-lime">{open.fromPrice}</span>
                </p>
                <p className="mt-4 rounded-2xl bg-lime/10 px-4 py-3 text-sm font-semibold text-lime">
                  Your first class is free. Come train with us and see the difference.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={waLink(`Hi ${config.businessName}! I want to enquire about ${open.name} (${open.batch}, Coach ${open.coach}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[10px] bg-lime text-base font-black text-black transition hover:bg-[#d8ff5c]"
                  >
                    <WhatsAppIcon /> Enquire on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={close}
                    className="flex min-h-12 items-center justify-center rounded-[10px] border border-white/30 px-6 text-base font-bold text-paper"
                  >
                    Back
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
