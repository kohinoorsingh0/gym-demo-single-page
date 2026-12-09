"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/data/site";
import { config, waLink } from "@/config";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { ChevronIcon } from "@/components/Icons";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Good to know"
          title={<>Frequently asked <span className="text-lime">questions.</span></>}
        />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.05}>
                <div className={`overflow-hidden rounded-2xl border transition ${isOpen ? "border-lime/50 bg-ink-card" : "border-ink-line bg-ink-card"}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base font-black text-paper sm:text-lg">{f.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "rotate-180 bg-lime text-ink" : "bg-ink-line text-paper"}`}>
                      <ChevronIcon className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-paper/75 sm:text-[15px]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
        <FadeUp className="mt-8 text-center" delay={0.15}>
          <a
            href={waLink(`Hi ${config.businessName}! I have a question about joining.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-paper/30 px-6 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
          >
            Talk to our team on WhatsApp
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
