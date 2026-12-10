"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { results } from "@/data/site";
import { FadeUp, SectionHeading } from "@/components/Reveal";

/**
 * Before/after drag slider. The before and after halves are two different
 * photos of the same member: before.webp (heavier) and after.webp (fit),
 * with faces aligned (eyes at the same height), so the drag handle reveals
 * a visible change.
 */
export default function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section id="results" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Built, not given."
          title={<>Real members. <span className="text-lime">Real results.</span></>}
          sub="Drag the slider to see the difference consistent training makes."
        />

        <FadeUp className="mx-auto mt-10 max-w-xl" delay={0.1}>
          <div
            ref={ref}
            className="relative aspect-[3/4] touch-none overflow-hidden rounded-[20px] border border-ink-line select-none"
            onPointerDown={(e) => {
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              update(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) update(e.clientX);
            }}
            role="slider"
            aria-label="Before and after comparison slider"
            aria-valuenow={Math.round(pos)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5));
              if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5));
            }}
          >
            {/* "After" — full colour */}
            <Image
              src="/images/after.webp"
              alt="After — IronFit member after consistent training"
              width={960}
              height={1280}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* "Before" — the same member before training, clipped to the left of the handle */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Image
                src="/images/before.webp"
                alt="Before — IronFit member before training"
                width={960}
                height={1280}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-paper">BEFORE</span>
            <span className="absolute top-4 right-4 rounded-full bg-lime px-3 py-1 text-xs font-black text-black">AFTER</span>
            <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
              <div className="absolute inset-y-0 -left-px w-0.5 bg-lime" />
              <div className="absolute top-1/2 -left-5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-black shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                </svg>
              </div>
            </div>
          </div>
        </FadeUp>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {results.map((r, i) => (
            <FadeUp key={r.stat} delay={i * 0.08}>
              <div className="rounded-[20px] border border-ink-line bg-ink-card p-6 text-center">
                <p className="font-display text-2xl font-normal tracking-wide text-lime uppercase">{r.stat}</p>
                <p className="mt-2 text-sm font-semibold text-[#d4d4d4]">
                  {r.name} · {r.time}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-10 text-center" delay={0.15}>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#d4d4d4]">
            Try it free — Your first class is free. Book a trial and experience the difference.
          </p>
          <a
            href="#trial"
            className="mt-5 inline-flex min-h-12 items-center rounded-[10px] bg-lime px-6 text-base font-black text-black transition hover:bg-[#d8ff5c]"
          >
            Book Free Trial
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
