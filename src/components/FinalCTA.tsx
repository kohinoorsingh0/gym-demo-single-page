"use client";

import { config } from "@/config";
import { FadeUp } from "@/components/Reveal";
import { PhoneIcon } from "@/components/Icons";

export default function FinalCTA() {
  return (
    <section className="bg-lime py-16 text-black sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <FadeUp>
          <h2 className="font-display text-4xl leading-[0.95] font-normal tracking-wide uppercase sm:text-5xl md:text-6xl">
            Ready to get stronger?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed font-semibold text-black/75 sm:text-lg">
            Your first class is free. Walk in, train with us, and feel the difference.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#trial"
              className="flex min-h-12 items-center rounded-[10px] bg-black px-6 text-base font-black text-lime transition hover:bg-[#1a1a1a]"
            >
              Start Free Trial
            </a>
            <a
              href={`tel:${config.phoneTel}`}
              className="flex min-h-12 items-center gap-2 rounded-[10px] border-2 border-black/60 px-6 text-base font-black text-black transition hover:border-black"
            >
              <PhoneIcon className="h-4 w-4" /> Call the Gym
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
