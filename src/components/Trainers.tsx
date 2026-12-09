"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { trainers, type Trainer } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CloseIcon, WhatsAppIcon } from "@/components/Icons";

export default function Trainers() {
  const [open, setOpen] = useState<Trainer | null>(null);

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
    <section id="trainers" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Meet your coaches"
          title={<>Train with <span className="text-lime">the best.</span></>}
          sub="Certified coaches for strength, yoga, cardio and nutrition — the people behind every transformation."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {trainers.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-[20px] border border-ink-line bg-ink-card"
            >
              <button
                type="button"
                onClick={() => setOpen(t)}
                className="relative block w-full overflow-hidden text-left"
                aria-label={`View ${t.name} profile`}
              >
                <Image
                  src={t.photo}
                  alt={`${t.name}, ${t.role} coach at ${config.businessName}`}
                  width={506}
                  height={506}
                  loading="lazy"
                  className="h-56 w-full object-cover object-top transition duration-500 group-hover:scale-110 sm:h-72"
                />
                <span className="absolute inset-0 flex items-end justify-center bg-lime/0 pb-4 opacity-0 transition duration-300 group-hover:bg-lime/20 group-hover:opacity-100">
                  <span className="rounded-full bg-lime px-4 py-2 text-sm font-black text-black">View profile</span>
                </span>
              </button>
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-lg leading-tight font-normal tracking-wide text-paper uppercase sm:text-xl">{t.name}</h3>
                <p className="mt-1 text-sm font-semibold text-lime">{t.role}</p>
                <p className="mt-1 text-xs font-semibold text-ash">
                  {t.speciality} · {t.experience} experience
                </p>
              </div>
            </motion.article>
          ))}
        </div>
        <FadeUp className="mt-8" delay={0.1}>
          <p className="text-center text-sm text-ash">
            6 expert trainers on the floor — strength, yoga, CrossFit, cardio and Zumba covered.
          </p>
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
            aria-label={`${open.name} — trainer profile`}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-3xl border border-ink-line bg-ink-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <Image
                  src={open.photo}
                  alt={`${open.name}, ${open.role} at ${config.businessName}`}
                  width={506}
                  height={506}
                  className="h-80 w-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close trainer profile"
                  className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-paper"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-normal tracking-wide text-paper uppercase">{open.name}</h3>
                <p className="mt-1 text-base font-bold text-lime">{open.role}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4 border-b border-ink-line pb-2">
                    <dt className="font-semibold text-ash">Speciality</dt>
                    <dd className="font-bold text-paper">{open.speciality}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-ink-line pb-2">
                    <dt className="font-semibold text-ash">Experience</dt>
                    <dd className="font-bold text-paper">{open.experience}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-ink-line pb-2">
                    <dt className="font-semibold text-ash">Certification</dt>
                    <dd className="font-bold text-paper">{open.certification}</dd>
                  </div>
                  {open.classes && (
                    <div className="flex justify-between gap-4 border-b border-ink-line pb-2">
                      <dt className="font-semibold text-ash">Classes</dt>
                      <dd className="font-bold text-paper">{open.classes}</dd>
                    </div>
                  )}
                </dl>
                {open.bio && <p className="mt-4 text-[15px] leading-relaxed text-[#d4d4d4]">{open.bio}</p>}
                <a
                  href={waLink(`Hi ${config.businessName}! I want a session with ${open.name} (${open.role}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-lime text-base font-black text-black transition hover:bg-[#d8ff5c]"
                >
                  <WhatsAppIcon /> Train with {open.name.split(" ")[0]}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
