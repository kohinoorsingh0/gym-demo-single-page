"use client";

import { config, waLink } from "@/config";
import { PhoneIcon, WhatsAppIcon, BoltIcon, MapPinIcon, ClockIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime text-black">
                <BoltIcon className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-normal tracking-wide text-paper uppercase">
                Iron<span className="text-lime">Fit</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ash">
              Karnal&apos;s premium gym &amp; fitness studio.
            </p>
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
            >
              {config.instagramHandle}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-black tracking-widest text-paper uppercase">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-ash">
              <li><a href="#programs" className="hover:text-lime">Programs</a></li>
              <li><a href="#trainers" className="hover:text-lime">Trainers</a></li>
              <li><a href="#plans" className="hover:text-lime">Memberships</a></li>
              <li><a href="#schedule" className="hover:text-lime">Schedule</a></li>
              <li><a href="#gallery" className="hover:text-lime">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-lime">Reviews</a></li>
              <li><a href="#faq" className="hover:text-lime">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-black tracking-widest text-paper uppercase">Quick links</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-ash">
              <li><a href="#gallery" className="hover:text-lime">Gallery</a></li>
              <li><a href="#top" className="hover:text-lime">Blog</a></li>
              <li><a href="#top" className="hover:text-lime">Contact</a></li>
              <li><a href="#trial" className="hover:text-lime">Free trial</a></li>
              <li><a href="#top" className="hover:text-lime">Admin</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-black tracking-widest text-paper uppercase">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm font-semibold text-ash">
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>{config.address}</span>
              </li>
              <li>
                <a href={`tel:${config.phoneTel}`} className="hover:text-lime">{config.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${config.email}`} className="hover:text-lime">{config.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>
                  Mon–Sat: 5:30 AM – 10:00 PM<br />Sun: 7:00 AM – 1:00 PM
                </span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`tel:${config.phoneTel}`}
                className="flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
              >
                <PhoneIcon className="h-4 w-4" /> Call
              </a>
              <a
                href={waLink(`Hi ${config.businessName}! I want to know about memberships.`)}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-2 rounded-full bg-lime px-4 text-sm font-black text-black transition hover:bg-[#d8ff5c]"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <a
              href={config.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-lime underline underline-offset-4"
            >
              Get directions
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink-line pt-6 text-xs font-semibold text-ash sm:flex-row sm:items-center">
          <p>© 2026 IronFit Gym · Demo website</p>
          <p>Demo website — no real payments.</p>
        </div>
      </div>
    </footer>
  );
}
