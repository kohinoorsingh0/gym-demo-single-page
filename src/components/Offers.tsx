"use client";

import { config, waLink } from "@/config";
import { offers } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { BoltIcon } from "@/components/Icons";

export default function Offers() {
  return (
    <section id="offers" className="bg-ink-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Limited offers"
          title={<>Save on your <span className="text-lime">membership.</span></>}
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {offers.map((o, i) => (
            <FadeUp key={o.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-[20px] border border-lime/50 bg-ink-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-black">
                  <BoltIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-normal tracking-wide text-paper uppercase">{o.title}</h3>
                <p className="mt-1 font-display text-3xl tracking-wide text-lime">{o.discount}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#d4d4d4]">{o.detail}</p>
                <p className="mt-4 text-xs font-bold tracking-widest text-ash uppercase">{o.valid}</p>
                <a
                  href={waLink(`Hi ${config.businessName}! I want to claim the ${o.title} offer (${o.discount}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[10px] bg-lime px-5 text-sm font-black text-black transition hover:bg-[#d8ff5c]"
                >
                  Claim this offer
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
