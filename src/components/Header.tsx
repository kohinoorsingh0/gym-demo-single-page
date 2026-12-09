"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { PhoneIcon, WhatsAppIcon, BoltIcon } from "@/components/Icons";

const links = [
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Memberships", href: "#plans" },
  { label: "Schedule", href: "#schedule" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Navigate to an on-page section in JS instead of relying on the
   * browser's native anchor jump. Native jumps break from the mobile
   * menu: the click handler closes the menu (unmounting the clicked
   * anchor mid-navigation) and Chrome then sets the hash but never
   * scrolls — verified in a real browser (scrollY stayed 0). Scrolling
   * after the menu's 300ms exit animation always lands correctly.
   */
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasMenuOpen = open;
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    window.setTimeout(
      () => el.scrollIntoView({ behavior: "smooth", block: "start" }),
      wasMenuOpen ? 320 : 0
    );
    window.history.replaceState(null, "", href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-black transition-all duration-300 ${
        scrolled ? "shadow-lg shadow-black/40" : ""
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${scrolled ? "h-14" : "h-16"}`}>
        <a href="#top" onClick={(e) => goTo(e, "#top")} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime text-black">
            <BoltIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-black tracking-tight text-paper">
            IRON<span className="text-lime">FIT</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)} className="text-sm font-semibold text-paper/80 transition hover:text-lime">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={`tel:${config.phoneTel}`}
            className="flex min-h-11 items-center gap-2 rounded-full border border-paper/25 px-4 text-sm font-bold text-paper transition hover:border-lime hover:text-lime"
          >
            <PhoneIcon className="h-4 w-4" /> Call
          </a>
          <a
            href="#trial"
            onClick={(e) => goTo(e, "#trial")}
            className="flex min-h-11 items-center rounded-full bg-lime px-5 text-sm font-black text-ink transition hover:bg-lime-deep"
          >
            Free Trial
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-paper/25 text-paper md:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-ink-line bg-ink md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => goTo(e, l.href)}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-paper/85 hover:bg-ink-card hover:text-lime"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#trial"
                onClick={(e) => goTo(e, "#trial")}
                className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime text-base font-black text-ink"
              >
                Book Free Trial
              </a>
              <a
                href={waLink(`Hi ${config.businessName}! I want to book a free trial.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full border border-paper/30 text-base font-bold text-paper"
              >
                <WhatsAppIcon /> WhatsApp Us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
