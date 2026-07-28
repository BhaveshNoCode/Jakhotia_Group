"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(
      () => setActive((index) => (index + 1) % heroSlides.length),
      6200,
    );
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const slide = heroSlides[active];
  const go = (direction: number) =>
    setActive((index) => (index + direction + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-green-ink text-white">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image + active}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease },
            scale: { duration: 7.5, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,18,11,.91)_0%,rgba(7,20,13,.58)_48%,rgba(7,14,10,.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,15,9,.68)_0%,transparent_55%)]" />
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_78%_28%,transparent_0,transparent_8rem,rgba(255,255,255,.08)_8.05rem,transparent_8.15rem)]" />

      <div className="container-x relative z-10 flex min-h-[100svh] items-end pb-[clamp(4.5rem,8vw,7rem)] pt-40">
        <div className="grid w-full items-end gap-12 lg:grid-cols-[1fr_auto]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: .85, ease }}
              aria-live="polite"
            >
              <p className="mb-6 flex items-center gap-4 text-[0.68rem] font-bold uppercase tracking-[0.36em] text-green-bright">
                <span className="h-px w-9 bg-current" />
                {slide.overline}
              </p>
              <h1 className="display-title max-w-[12ch] text-white">
                {slide.title}
              </h1>
              <Link href="/manufacturer-of-pp-woven-sacks" className="btn btn-primary mt-9">
                READ MORE <span aria-hidden="true">↗</span>
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-5 lg:flex-col lg:items-end">
            <span className="font-serif text-3xl tabular-nums">
              {String(active + 1).padStart(2, "0")}
              <span className="mx-2 text-white/30">/</span>
              <span className="text-lg text-white/45">{String(heroSlides.length).padStart(2, "0")}</span>
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-lg transition-colors hover:border-white hover:bg-white hover:text-green-ink"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-lg transition-colors hover:border-white hover:bg-white hover:text-green-ink"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex h-1">
        {heroSlides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Slide ${index + 1}`}
            className="relative flex-1 bg-white/15"
          >
            {index === active && (
              <motion.span
                key={active}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0 : 6.2, ease: "linear" }}
                className="absolute inset-0 origin-left bg-green-bright"
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
