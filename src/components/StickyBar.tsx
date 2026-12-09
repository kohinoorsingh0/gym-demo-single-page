"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config, waLink } from "@/config";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-ink-line bg-ink/95 backdrop-blur-md md:hidden"
        >
          <div className="flex gap-2 p-3">
            <a
              href={`tel:${config.phoneTel}`}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-paper/30 text-sm font-bold text-paper"
            >
              <PhoneIcon className="h-4 w-4" /> Call
            </a>
            <a
              href={waLink(`Hi ${config.businessName}! I want to book a free trial.`)}
              target="_blank"
              rel="noreferrer"
              className="relative flex min-h-12 flex-[2] items-center justify-center gap-2 rounded-full bg-lime text-sm font-black text-ink"
            >
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-lime" style={{ animation: "pulseRing 1.8s ease-out infinite" }} />
              <span className="relative flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
