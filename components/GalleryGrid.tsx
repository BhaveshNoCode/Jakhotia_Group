"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

type GalleryImage = {
  src: string;
  caption: string;
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((active + 1) % images.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + images.length) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, images.length]);

  return (
    <>
      <button type="button" onClick={() => setActive(0)} className="btn btn-dark mb-10">
        Show slideshow <span aria-hidden="true">↗</span>
      </button>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4">
        {images.map((image, index) => (
          <motion.button
            key={image.src}
            type="button"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: .75, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * .04 }}
            onClick={() => setActive(index)}
            aria-label={image.caption}
            className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-green-ink"
          >
            <Image
              src={image.src}
              alt={image.caption}
              width={900}
              height={680}
              sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
              className="h-auto w-full object-cover transition duration-[900ms] ease-premium group-hover:scale-105 group-hover:opacity-75"
            />
            <span className="absolute inset-0 grid place-items-center bg-green-ink/0 text-2xl text-white opacity-0 transition-all duration-500 group-hover:bg-green-ink/20 group-hover:opacity-100">
              ↗
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={images[active].caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] grid place-items-center bg-green-ink/95 p-4 backdrop-blur-xl sm:p-8"
            onClick={() => setActive(null)}
          >
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: .94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: .94 }}
              transition={{ duration: .5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={images[active].src}
                alt={images[active].caption}
                width={1600}
                height={1100}
                priority
                className="max-h-[78vh] w-auto max-w-[88vw] rounded-[1.2rem] object-contain"
              />
              <span className="mt-4 block text-center text-[0.65rem] font-bold uppercase tracking-[.2em] text-white/55">
                {images[active].caption}
              </span>
            </motion.div>

            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/25 text-2xl text-white"
            >
              ×
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((active - 1 + images.length) % images.length);
              }}
              aria-label="Previous image"
              className="absolute bottom-5 left-5 grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white sm:bottom-auto sm:top-1/2"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((active + 1) % images.length);
              }}
              aria-label="Next image"
              className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white sm:bottom-auto sm:top-1/2"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
