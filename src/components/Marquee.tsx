"use client";

import { marqueeItems } from "@/data/site";
import { DiamondIcon } from "@/components/Icons";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden border-y border-ink-line bg-lime py-3" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-base font-normal tracking-[0.18em] text-black uppercase">
            {item}
            <DiamondIcon className="h-3 w-3 text-black/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
