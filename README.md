# IronFit Gym — Single Page Demo (repo 1 of 4)

Single-page gym demo website for IronFit Gym, Karnal. Built from the Figma Make design
(https://envoy-watch-58827666.figma.site/) with the Figma spec's exact business data.

Live demo: https://gym-demo-single-page-kohinoor9.vercel.app/

## Stack

Next.js 15.5 + React 19 + TypeScript (strict) + Tailwind CSS 4 + framer-motion.
No database, no admin panel in this repo (repo 1 = Single Page only).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Deploy: Vercel, framework Next.js, no env vars.

## Sections (in order)

Hero (Anton headlines, lime accent) → lime marquee → stats (300+ members, 4.8 rating,
6 trainers, 5+ years) → Why IronFit → 6 featured programs (detail dialog) →
6 trainers (profile dialog) → before/after drag slider + results → membership plans
(Monthly / Quarterly / Yearly toggle, compare table, plan quiz) → today's classes
(day tabs default to today, 20 classes/week) → BMI calculator → 2 offers →
gallery (4 tiles + lightbox over 8 photos) → member reviews (auto carousel) →
free trial form (on-site confirmation + WhatsApp deep link) → FAQ → final CTA →
footer → sticky Call + WhatsApp bar (mobile only).

## Business data

All data lives in `src/config.ts` (identity, contact, hours) and `src/data/site.ts`
(plans, programs, trainers, schedule, gallery, reviews, FAQs, offers).
IronFit Gym, SCO 18, Sector 7 Market, Karnal, Haryana 132001 · +91 98765 43210 ·
ironfit.karnal@gmail.com. Images are self-hosted in `public/images/` (WebP).
