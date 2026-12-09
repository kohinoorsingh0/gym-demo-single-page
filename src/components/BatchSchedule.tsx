"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { schedule, scheduleDays } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { ClockIcon } from "@/components/Icons";

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export default function BatchSchedule() {
  const today = dayNames[new Date().getDay()];
  const [day, setDay] = useState<string>(today);

  const classes = schedule[day] ?? [];

  return (
    <section id="schedule" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Train today"
          title={<>Today&apos;s <span className="text-lime">classes.</span></>}
          sub="20 classes a week. Pick a day, pick a batch, book your slot on WhatsApp."
        />

        <FadeUp className="mt-8" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Day of the week">
            {scheduleDays.map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={day === d}
                onClick={() => setDay(d)}
                className={`flex min-h-11 min-w-11 items-center justify-center rounded-full px-3.5 text-sm font-bold transition ${
                  day === d
                    ? "bg-lime text-black"
                    : "border border-white/25 text-paper/75 hover:border-lime hover:text-lime"
                }`}
              >
                {d}
                {d === today && <span className="sr-only"> (today)</span>}
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-xs font-bold tracking-widest text-ash uppercase">
            Showing {day === today ? "today" : day}
          </p>
        </FadeUp>

        <AnimatePresence mode="wait">
          <motion.ul
            key={day}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-6 space-y-3"
          >
            {classes.map((c, i) => (
              <motion.li
                key={c.time + c.program}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <div className="flex items-center gap-4 rounded-[16px] border border-ink-line bg-ink-card px-5 py-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg leading-tight font-normal tracking-wide text-paper uppercase">
                      {c.time} · {c.program}
                    </span>
                    <span className="block truncate text-sm font-semibold text-ash">
                      Coach {c.trainer}
                      {c.status === "seats" && c.seats !== undefined && ` · ${c.seats} seats left`}
                      {c.status === "full" && " · Full"}
                      {c.status === "soon" && " · Starting soon"}
                    </span>
                  </span>
                  {c.status === "full" ? (
                    <button type="button" disabled className="shrink-0 cursor-not-allowed rounded-full bg-ink-line px-4 py-2.5 text-xs font-black text-ash">
                      Full
                    </button>
                  ) : c.status === "soon" ? (
                    <button type="button" disabled className="shrink-0 cursor-not-allowed rounded-full bg-ink-line px-4 py-2.5 text-xs font-black text-ash">
                      Starting soon
                    </button>
                  ) : (
                    <a
                      href={waLink(`Hi ${config.businessName}! I want to book a slot for ${c.program} on ${day} at ${c.time} with Coach ${c.trainer}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 shrink-0 items-center rounded-full bg-lime px-4 py-2.5 text-xs font-black text-black transition hover:bg-[#d8ff5c]"
                    >
                      Book slot
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <FadeUp className="mt-8 text-center" delay={0.1}>
          <a href="#schedule" className="inline-flex min-h-12 items-center rounded-[10px] border border-white/30 px-6 text-base font-bold text-paper transition hover:border-lime hover:text-lime">
            View full schedule
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
