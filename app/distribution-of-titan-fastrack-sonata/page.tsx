import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { watchDistribution } from "@/lib/site";

export const metadata: Metadata = {
  title: "Distribution of Titan, Fastrack, Sonata.",
  description: "Distribution of Titan, Fastrack, Sonata.",
  alternates: { canonical: "/distribution-of-titan-fastrack-sonata" },
};

export default function WatchDistributionPage() {
  return (
    <>
      <PageHero
        crumb="DISTRIBUTION OF TITAN, FASTRACK, SONATA."
        title="Distribution of Titan, Fastrack, Sonata."
        image="/images/business/kma.jpg"
      />

      <section className="section-space">
        <div className="container-x grid items-center gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/business/watches.jpg"
                alt="Desktop-KMA-new"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-ink/65 to-transparent" />
              <span className="absolute bottom-7 left-7 text-[0.66rem] font-bold uppercase tracking-[.2em] text-white">
                Distribution of Titan, Fastrack, Sonata.
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">Certifications</span>
            </Reveal>
            <Reveal delay={.08}>
              <h2 className="mt-6 text-[clamp(3rem,5.5vw,5.8rem)]">Process Engineering Solutions</h2>
            </Reveal>
            <Reveal delay={.16}>
              <p className="mt-9 font-serif text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.2] text-green-ink">
                {watchDistribution}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
