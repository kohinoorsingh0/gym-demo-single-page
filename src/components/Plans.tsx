"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { plans, compareRows, quizQuestions, quizResult, billingLabels, type Billing } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CheckIcon, SparkleIcon, ChevronIcon } from "@/components/Icons";

const order: Billing[] = ["monthly", "quarterly", "yearly"];

export default function Plans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [compareOpen, setCompareOpen] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  const recommendation = quizDone ? quizResult(answers) : null;

  const resetQuiz = () => {
    setAnswers([]);
    setQuizDone(false);
  };

  return (
    <section id="plans" className="bg-ink-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Membership"
          title={<>Choose your <span className="text-lime">plan.</span></>}
          sub="Clear pricing, no hidden charges. Switch billing to see quarterly and yearly prices."
        />

        <FadeUp className="mt-8 flex justify-center" delay={0.1}>
          <div className="inline-flex rounded-full border border-ink-line bg-ink-card p-1" role="tablist" aria-label="Billing period">
            {order.map((b) => (
              <button
                key={b}
                type="button"
                role="tab"
                aria-selected={billing === b}
                onClick={() => setBilling(b)}
                className={`relative min-h-11 rounded-full px-4 text-sm font-bold transition sm:px-5 ${
                  billing === b ? "text-black" : "text-paper/70 hover:text-paper"
                }`}
              >
                {billing === b && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full bg-lime"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{billingLabels[b]}</span>
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan, i) => {
            const price = plan.prices[billing];
            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col rounded-[20px] border p-6 ${
                  plan.popular
                    ? "border-lime bg-ink-card shadow-[0_0_50px_rgba(200,245,66,0.15)]"
                    : "border-ink-line bg-ink-card"
                }`}
              >
                {plan.tag && (
                  <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[11px] font-black tracking-widest text-black uppercase">
                    <SparkleIcon className="h-3 w-3" /> {plan.tag}
                  </span>
                )}
                <h3 className="font-display text-2xl font-normal tracking-wide text-paper uppercase">{plan.name}</h3>
                <p className="mt-4">
                  <span className="font-display text-4xl font-normal tracking-wide text-paper">
                    ₹{price.amount.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-1 text-sm font-semibold text-ash">{price.per}</span>
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-paper/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hi ${config.businessName}! I want the ${plan.name} plan (${billingLabels[billing]} — ₹${price.amount.toLocaleString("en-IN")}${price.per}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 flex min-h-12 items-center justify-center rounded-[10px] text-base font-black transition ${
                    plan.popular ? "bg-lime text-black hover:bg-[#d8ff5c]" : "border border-white/30 text-paper hover:border-lime hover:text-lime"
                  }`}
                >
                  Join {plan.name}
                </a>
              </motion.article>
            );
          })}
        </div>

        <FadeUp className="mt-6 text-center" delay={0.1}>
          <p className="text-sm text-ash">Prices include GST. Cancel anytime.</p>
        </FadeUp>

        {/* Compare table */}
        <FadeUp className="mx-auto mt-8 max-w-3xl" delay={0.1}>
          <button
            type="button"
            onClick={() => setCompareOpen((v) => !v)}
            aria-expanded={compareOpen}
            className="flex min-h-12 w-full items-center justify-between gap-4 rounded-[16px] border border-ink-line bg-ink-card px-5 py-3 text-left"
          >
            <span className="font-display text-lg font-normal tracking-wide text-paper uppercase">Compare all plans</span>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${compareOpen ? "rotate-180 bg-lime text-black" : "bg-ink-line text-paper"}`}>
              <ChevronIcon className="h-4 w-4" />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {compareOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="overflow-x-auto rounded-[16px] border border-ink-line bg-ink-card">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink-line">
                        <th className="px-4 py-3 font-bold text-ash">Feature</th>
                        <th className="px-4 py-3 font-display text-base font-normal tracking-wide text-paper uppercase">Basic</th>
                        <th className="px-4 py-3 font-display text-base font-normal tracking-wide text-lime uppercase">Pro</th>
                        <th className="px-4 py-3 font-display text-base font-normal tracking-wide text-paper uppercase">Premium</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map((row) => (
                        <tr key={row.label} className="border-b border-ink-line last:border-0">
                          <td className="px-4 py-3 font-semibold text-paper">{row.label}</td>
                          {row.values.map((v, i) => (
                            <td key={i} className="px-4 py-3 font-bold text-paper/85">
                              {v === "✓" ? <CheckIcon className="h-4 w-4 text-lime" /> : v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeUp>

        {/* Plan quiz */}
        <FadeUp className="mx-auto mt-10 max-w-2xl" delay={0.1}>
          <div className="rounded-[20px] border border-ink-line bg-ink-card p-6 sm:p-8">
            <h3 className="font-display text-2xl font-normal tracking-wide text-paper uppercase">Not sure which plan fits?</h3>
            <p className="mt-1 text-sm text-ash">Answer 3 quick questions and we will recommend a plan.</p>
            {quizDone && recommendation ? (
              <div className="mt-6 text-center">
                <p className="text-sm font-bold tracking-widest text-ash uppercase">We recommend</p>
                <p className="mt-1 font-display text-5xl font-normal tracking-wide text-lime uppercase">{recommendation}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href="#plans"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#plans")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex min-h-12 items-center rounded-[10px] bg-lime px-6 text-base font-black text-black transition hover:bg-[#d8ff5c]"
                  >
                    View {recommendation}
                  </a>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="flex min-h-12 items-center rounded-[10px] border border-white/30 px-6 text-base font-bold text-paper transition hover:border-lime hover:text-lime"
                  >
                    Retake quiz
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {quizQuestions.map((q, qi) => (
                  <div key={q.q}>
                    <p className="text-sm font-bold text-paper">
                      {qi + 1}. {q.q}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const next = [...answers];
                            next[qi] = opt;
                            setAnswers(next);
                            if (next.filter(Boolean).length === quizQuestions.length) setQuizDone(true);
                          }}
                          aria-pressed={answers[qi] === opt}
                          className={`flex min-h-11 items-center rounded-full border px-4 text-sm font-bold transition ${
                            answers[qi] === opt
                              ? "border-lime bg-lime text-black"
                              : "border-white/30 text-paper hover:border-lime hover:text-lime"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="text-xs font-semibold text-ash">
                  {answers.filter(Boolean).length} of {quizQuestions.length} answered
                </p>
              </div>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
