"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-[1000] border-b transition-all duration-500",
          scrolled
            ? "border-line/70 bg-cream/95 text-ink shadow-[0_16px_50px_-40px_rgba(16,37,27,.7)] backdrop-blur-xl"
            : "border-white/10 bg-gradient-to-b from-black/40 to-transparent text-white",
        ].join(" ")}
      >
        <div
          className={[
            "hidden border-b text-[0.67rem] font-semibold tracking-[0.08em] transition-all duration-500 lg:block",
            scrolled ? "h-0 overflow-hidden border-transparent opacity-0" : "h-9 border-white/10 opacity-80",
          ].join(" ")}
        >
          <div className="container-x flex h-full items-center justify-end gap-6">
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-green-bright">
              {site.email}
            </a>
            <a href="tel:+919440480000" className="transition-colors hover:text-green-bright">
              Phone: {site.phone}
            </a>
          </div>
        </div>

        <div
          className={[
            "container-x flex items-center justify-between gap-8 transition-all duration-500",
            scrolled ? "h-[76px]" : "h-[92px]",
          ].join(" ")}
        >
          <Link href="/" aria-label="Jakhotia Group home" className="group flex items-center gap-3">
            <span className="relative h-14 w-14 overflow-hidden rounded-full border border-white/25 bg-white shadow-[0_12px_35px_-18px_rgba(0,0,0,.55)]">
              <Image
                src={site.logo}
                alt="Jakhotia Group"
                fill
                priority
                sizes="56px"
                className="translate-y-[20%] scale-[1.75] object-contain"
              />
            </span>
            <span className="hidden leading-none sm:block">
              <strong className="block font-serif text-[1.7rem] font-semibold tracking-[-0.03em]">Jakhotia</strong>
              <small className="mt-1 block text-[0.55rem] font-bold uppercase tracking-[0.42em] text-green-bright">
                Group
              </small>
            </span>
          </Link>

          <nav className="hidden items-center gap-[clamp(1.1rem,2vw,2.2rem)] lg:flex" aria-label="Primary navigation">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                item.children?.some((child) => pathname === child.href);
              return (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className={[
                      "relative flex items-center gap-1 py-8 text-[0.68rem] font-bold tracking-[0.13em] transition-colors",
                      active ? "text-green-bright" : "",
                    ].join(" ")}
                  >
                    {item.label}
                    {item.children && <span aria-hidden="true" className="text-[0.55rem]">⌄</span>}
                    <span
                      className={[
                        "absolute inset-x-0 bottom-5 h-px origin-left bg-green-bright transition-transform duration-500",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      ].join(" ")}
                    />
                  </Link>

                  {item.children && (
                    <div className="invisible absolute right-0 top-[calc(100%-1px)] w-80 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-line bg-cream p-2 text-ink shadow-[0_30px_80px_-30px_rgba(16,37,27,.55)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[0.78rem] font-semibold leading-relaxed transition-colors hover:bg-white hover:text-green-deep"
                          >
                            <span>{child.label}</span>
                            <span aria-hidden="true" className="text-green">↗</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Menu"
            className="relative grid h-12 w-12 place-items-center rounded-full border border-current/30 lg:hidden"
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-3/4 self-end bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: .7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[1200] overflow-y-auto bg-green-ink px-6 pb-10 pt-8 text-white lg:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-2xl flex-col">
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl">Jakhotia Group</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-2xl"
                >
                  ×
                </button>
              </div>

              <ul className="my-auto py-12">
                {nav.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: .12 + index * .06 }}
                    className="border-b border-white/10 py-3"
                  >
                    <Link href={item.href} className="block font-serif text-[clamp(2rem,9vw,3.3rem)] leading-none">
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="mt-3 grid gap-2 pl-1">
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href} className="text-[0.78rem] leading-relaxed text-white/60">
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-col gap-1 border-t border-white/10 pt-6 text-[0.76rem] text-white/60">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href="tel:+919440480000">Phone: {site.phone}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
