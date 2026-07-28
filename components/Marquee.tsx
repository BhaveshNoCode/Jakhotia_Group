"use client";

import Image from "next/image";
import { clients } from "@/lib/site";

export function ClientsMarquee() {
  const row = [...clients, ...clients];
  return (
    <div className="group overflow-hidden">
      <div className="flex w-max animate-marquee items-center gap-14 group-hover:[animation-play-state:paused]">
        {row.map((c, i) => (
          <div
            key={i}
            className="relative h-16 w-36 flex-none opacity-70 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
          >
            <Image
              src={c.logo}
              alt={c.name}
              fill
              sizes="144px"
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
