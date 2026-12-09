"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/Icons";

export default function TrialForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setDone(true);
    const msg = `Hi ${config.businessName}! I want to book my FREE trial.\nName: ${name.trim()}\nMobile: +91 ${digits}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="trial" className="bg-lime py-16 text-ink sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-ink/10 px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-ink uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              Start with a free trial
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight font-normal tracking-wide uppercase sm:text-4xl md:text-[2.75rem]">
              Book your free trial class
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/70">
              Book your free trial class and experience IronFit before you commit. Our team will confirm your slot on WhatsApp.
            </p>
          </FadeUp>

          <FadeUp delay={0.12}>
            <div className="rounded-3xl bg-ink p-7 text-paper shadow-2xl sm:p-8">
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8 text-center"
                  >
                    <motion.svg
                      viewBox="0 0 52 52"
                      className="mx-auto h-16 w-16"
                      aria-hidden="true"
                    >
                      <circle cx="26" cy="26" r="24" fill="none" stroke="#c8f542" strokeWidth="2.5" />
                      <motion.path
                        d="M14 27l8 8 16-17"
                        fill="none"
                        stroke="#c8f542"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="48"
                        strokeDashoffset="48"
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      />
                    </motion.svg>
                    <h3 className="mt-5 font-display text-2xl font-black">Trial request sent!</h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-paper/75">
                      WhatsApp opened with your details — send the message and our team will confirm your slot.
                    </p>
                    <button
                      type="button"
                      onClick={() => { setDone(false); setName(""); setPhone(""); }}
                      className="mt-6 rounded-full border border-paper/30 px-5 py-2.5 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
                    >
                      Book another trial
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={submit}
                    noValidate
                  >
                    <h3 className="font-display text-2xl font-black">Book My Free Trial</h3>
                    <p className="mt-1 text-sm text-paper/70">We will confirm your slot on WhatsApp.</p>
                    <div className="mt-6 space-y-4">
                      <div>
                        <label htmlFor="trial-name" className="text-sm font-bold">Full name</label>
                        <input
                          id="trial-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          autoComplete="name"
                          className="mt-1.5 min-h-12 w-full rounded-xl border border-ink-line bg-ink-soft px-4 text-base text-paper placeholder:text-ash focus:border-lime focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="trial-phone" className="text-sm font-bold">Mobile number</label>
                        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-ink-line bg-ink-soft focus-within:border-lime">
                          <span className="flex min-h-12 items-center border-r border-ink-line px-4 text-base font-bold text-paper/80">+91</span>
                          <input
                            id="trial-phone"
                            type="tel"
                            inputMode="numeric"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
                            placeholder="98765 43210"
                            autoComplete="tel"
                            className="min-h-12 w-full bg-transparent px-4 text-base text-paper placeholder:text-ash focus:outline-none"
                          />
                        </div>
                      </div>
                      {error && (
                        <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-sm font-semibold text-red-400" role="alert">
                          {error}
                        </motion.p>
                      )}
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-base font-black text-ink transition hover:bg-lime-deep"
                      >
                        <WhatsAppIcon /> Book My Free Trial
                      </motion.button>
                      <p className="text-center text-xs leading-relaxed text-ash">
                        Your information stays private and is only used to confirm your visit.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
