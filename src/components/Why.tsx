"use client";

import { FadeUp, SectionHeading } from "@/components/Reveal";
import { ShieldIcon, ClockIcon, CheckIcon, UsersIcon } from "@/components/Icons";

const cards = [
  {
    icon: ShieldIcon,
    title: "Expert Coaching",
    text: "Certified trainers who correct your form, track your progress and push you safely.",
  },
  {
    icon: ClockIcon,
    title: "Flexible Batches",
    text: "Early morning, midday, evening and ladies-only batches.",
  },
  {
    icon: CheckIcon,
    title: "Transparent Pricing",
    text: "No hidden charges. No pressure. Just honest monthly, quarterly and yearly plans.",
  },
  {
    icon: UsersIcon,
    title: "Everything Included",
    text: "Group classes, diet support and personal coaching under one roof.",
  },
];

export default function Why() {
  return (
    <section id="why" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why IronFit"
          title={<>Training that <span className="text-lime">works.</span></>}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <FadeUp key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-[20px] border border-ink-line bg-ink-card p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime/15 text-lime">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-normal tracking-wide text-paper uppercase">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#d4d4d4]">{c.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
