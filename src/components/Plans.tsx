"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { config, waLink } from "@/config";
import { plans, billingLabels, type Billing } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CheckIcon, SparkleIcon } from "@/components/Icons";

const order: Billing[] = ["monthly", "quarterly", "yearly"];

export default function Plans() {
  const [billing, setBilling] = useState<Billing>("monthly");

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
      </div>
    </section>
  );
}
