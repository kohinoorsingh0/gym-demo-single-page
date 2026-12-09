"use client";

import { stats } from "@/data/site";
import { Counter } from "@/components/Reveal";

export default function Stats() {
  return (
    <section className="bg-[#0A0A0A]" aria-label="IronFit in numbers">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-4xl font-normal text-paper sm:text-5xl">
              <Counter to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs leading-tight font-bold tracking-[0.18em] text-ash uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
