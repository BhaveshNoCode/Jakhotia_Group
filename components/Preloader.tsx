"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { site } from "@/lib/site";

export function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduce ? 100 : 850);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] grid place-items-center bg-green-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-24 w-24 overflow-hidden rounded-full bg-white shadow-lg2"
            >
              <Image src={site.logo} alt={site.name} fill priority sizes="96px" className="translate-y-[20%] scale-[1.75] object-contain" />
            </motion.div>
            <div className="h-[2px] w-44 overflow-hidden rounded bg-white/15">
              <div className="h-full w-2/5 animate-loadbar bg-gradient-to-r from-green-bright to-gold-soft" />
            </div>
            <div className="pl-[0.5em] font-cond text-[0.72rem] uppercase tracking-[0.5em] text-muted-lt">
              Manufacturer of PP Woven Sacks.
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
