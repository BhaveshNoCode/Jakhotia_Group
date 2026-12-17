import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { about, certifications, process } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturer of PP Woven Sacks.",
  description: "Manufacturer of PP Woven Sacks.",
  alternates: { canonical: "/manufacturer-of-pp-woven-sacks" },
};

export default function ManufacturerPage() {
  return (
    <>
      <PageHero
        title="We Are"
        image="/images/business/loom.jpg"
      />

      <section className="section-space">
        <div className="container-x grid items-center gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-[.9fr_1.1fr]">
          <RevealGroup className="mx-auto grid w-full max-w-lg grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <RevealItem key={cert.image} className={index === 0 ? "col-span-2" : ""}>
                <div
                  className={[
                    "relative overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-55px_rgba(16,37,27,.7)]",
                    index === 0 ? "aspect-[4/3]" : "aspect-square",
                  ].join(" ")}
                >
                  <Image
                    src={cert.image}
                    alt={cert.name}
                    fill
                    sizes={index === 0 ? "(max-width:1024px) 100vw, 32rem" : "(max-width:1024px) 50vw, 16rem"}
                    className={index === 0 ? "object-contain p-8" : "object-contain p-5"}
                  />
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <div>
            <Reveal>
              <span className="eyebrow">Certifications</span>
              <h2 className="mt-5 text-[clamp(3rem,5vw,5.4rem)]">Manufacturing Process</h2>
            </Reveal>
            <Reveal delay={.08}>
              <p className="prose-copy mt-8">{process.intro}</p>
            </Reveal>
            <Reveal delay={.16}>
              <p className="mt-8 font-serif text-3xl leading-snug text-green-ink">{process.stepsIntro}</p>
            </Reveal>
            <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-3">
              {process.steps.map((step, index) => (
                <RevealItem key={step.title}>
                  <div className="surface-card rounded-2xl p-5">
                    <span className="font-serif text-3xl text-green/50">0{index + 1}</span>
                    <p className="mt-2 text-[0.75rem] font-bold uppercase tracking-[.1em] text-green-ink">{step.title}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="section-space bg-sand">
        <div className="container-x">
          <div className="space-y-5">
            {process.steps.map((step, index) => (
              <Reveal key={step.title}>
                <article className="surface-card grid gap-8 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-[12rem_1fr]">
                  <div>
                    <span className="font-serif text-[5.5rem] leading-none text-green/20">0{index + 1}</span>
                    <h2 className="mt-3 text-[clamp(2.3rem,4vw,4rem)] text-green-ink">{step.title}</h2>
                  </div>
                  <div>
                    {step.body.split("\n\n").map((paragraph) => (
                      <p key={paragraph.slice(0, 30)} className="prose-copy mb-5 last:mb-0">{paragraph}</p>
                    ))}
                    {"points" in step && step.points && (
                      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                        {step.points.map((point) => (
                          <li key={point} className="border-t border-line pt-4 text-[0.85rem] text-muted">{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <RevealGroup className="mt-5 grid overflow-hidden rounded-[2rem] border border-white/10 bg-green-ink text-white sm:grid-cols-2 lg:grid-cols-3">
            {about.facilities.map((item, index) => (
              <RevealItem key={item}>
                <div className="h-full border-b border-r border-white/10 p-7">
                  <span className="font-serif text-3xl text-green-bright/65">0{index + 1}</span>
                  <p className="mt-4 text-[0.82rem] leading-6 text-white/65">{item}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
