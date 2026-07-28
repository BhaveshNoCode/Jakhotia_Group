import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { logisticsBusiness } from "@/lib/site";

export const metadata: Metadata = {
  title: "Logistics and Transport Business",
  description: "Logistics and Transport Business",
  alternates: { canonical: "/logistics-and-transport-business" },
};

export default function LogisticsBusinessPage() {
  return (
    <>
      <PageHero
        crumb="LOGISTICS AND TRANSPORT BUSINESS"
        title="Logistics and Transport Business"
        image="/images/business/petrol-pump.jpg"
      />

      <section className="section-space">
        <div className="container-x grid items-center gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <Reveal>
              <span className="eyebrow">Certifications</span>
            </Reveal>
            <Reveal delay={.08}>
              <h2 className="mt-6 text-[clamp(3rem,5.5vw,5.8rem)]">
                IOC Petrol Pump &amp; Logistics and Transport
              </h2>
            </Reveal>
            <Reveal delay={.16}>
              <p className="mt-9 font-serif text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.2] text-green-ink">
                {logisticsBusiness}
              </p>
            </Reveal>
          </div>

          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-55px_rgba(16,37,27,.8)]">
              <Image
                src="/images/business/petrol-pump.jpg"
                alt="petrolump"
                fill
                sizes="(max-width:1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-ink/70 to-transparent" />
              <span className="absolute bottom-7 left-7 max-w-xs text-[0.66rem] font-bold uppercase leading-5 tracking-[.18em] text-white">
                IOC Petrol Pump &amp; Logistics and Transport
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
