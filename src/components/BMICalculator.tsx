"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { config, waLink } from "@/config";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/Icons";

type Category = { label: string; advice: string; color: string; pct: number };

function categoryFor(bmi: number): Category {
  if (bmi < 18.5) return { label: "Underweight", advice: "Time to build — strength training plus a calorie-surplus nutrition plan.", color: "#f5c542", pct: 18 };
  if (bmi < 25) return { label: "Fit", advice: "Great base — now build strength and stay consistent.", color: "#c8f542", pct: 48 };
  if (bmi < 30) return { label: "Overweight", advice: "A fat-loss plan with cardio and a diet review will move this fast.", color: "#f59e42", pct: 72 };
  return { label: "Obese", advice: "Start with a coach-led plan — gentle cardio, strength and nutrition.", color: "#f54242", pct: 95 };
}

export default function BMICalculator() {
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("70");
  const [result, setResult] = useState<{ bmi: number; cat: Category } | null>(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const h = Number(height);
    const w = Number(weight);
    if (!h || h < 120 || h > 220 || !w || w < 25 || w > 300) {
      setError("Enter a height between 120–220 cm and a weight between 25–300 kg.");
      setResult(null);
      return;
    }
    setError("");
    const m = h / 100;
    const bmi = w / (m * m);
    setResult({ bmi, cat: categoryFor(bmi) });
  };

  return (
    <section id="bmi" className="bg-ink-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Stop thinking. Start lifting."
          title={<>Calculate your <span className="text-lime">BMI.</span></>}
          sub="Enter your height and weight — your BMI updates with one tap."
        />
        <div className="mx-auto mt-10 grid max-w-4xl items-start gap-6 md:grid-cols-2">
          <FadeUp>
            <div className="rounded-[20px] border border-ink-line bg-ink-card p-6 sm:p-7">
              <div className="space-y-4">
                <div>
                  <label htmlFor="bmi-height" className="text-sm font-bold text-paper">Height (cm)</label>
                  <input
                    id="bmi-height"
                    type="number"
                    inputMode="numeric"
                    min={120}
                    max={220}
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="175"
                    className="mt-1.5 min-h-12 w-full rounded-xl border border-ink-line bg-ink-soft px-4 text-base text-paper placeholder:text-ash focus:border-lime focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bmi-weight" className="text-sm font-bold text-paper">Weight (kg)</label>
                  <input
                    id="bmi-weight"
                    type="number"
                    inputMode="numeric"
                    min={25}
                    max={300}
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="mt-1.5 min-h-12 w-full rounded-xl border border-ink-line bg-ink-soft px-4 text-base text-paper placeholder:text-ash focus:border-lime focus:outline-none"
                  />
                </div>
                {error && (
                  <p className="text-sm font-semibold text-red-400" role="alert">{error}</p>
                )}
                <button
                  type="button"
                  onClick={calculate}
                  className="flex min-h-12 w-full items-center justify-center rounded-[10px] bg-lime text-base font-black text-black transition hover:bg-[#d8ff5c]"
                >
                  Calculate BMI
                </button>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12}>
            <div className="rounded-[20px] border border-ink-line bg-ink-card p-6 sm:p-7">
              {result ? (
                <>
                  <p className="text-xs font-bold tracking-[0.22em] text-ash uppercase">Your BMI</p>
                  <motion.p
                    key={result.bmi.toFixed(1)}
                    initial={{ scale: 0.9, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 font-display text-6xl font-normal tracking-wide text-paper"
                  >
                    {result.bmi.toFixed(1)}
                  </motion.p>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-ink-line">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: result.cat.color }}
                      animate={{ width: `${result.cat.pct}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] font-bold text-ash">
                    <span>Underweight</span><span>Fit</span><span>Overweight</span><span>Obese</span>
                  </div>
                  <p className="mt-5 text-lg font-black" style={{ color: result.cat.color }}>{result.cat.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/75">
                    BMI: {result.bmi.toFixed(1)} · Healthy weight range is 18.5–24.9. Our coaches can help you build strength and stay in range.
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-paper/75">{result.cat.advice}</p>
                  <a
                    href={waLink(`Hi ${config.businessName}! My BMI is ${result.bmi.toFixed(1)} (${result.cat.label}) — Height ${height} cm, Weight ${weight} kg. Please guide me.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-lime text-base font-black text-black transition hover:bg-[#d8ff5c]"
                  >
                    <WhatsAppIcon /> Ask a trainer on WhatsApp
                  </a>
                </>
              ) : (
                <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl font-normal tracking-wide text-paper uppercase">Your BMI will appear here</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ash">
                    Enter your height and weight, then tap Calculate BMI. Try 180 cm and 80 kg — that is 24.7, Fit.
                  </p>
                </div>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
