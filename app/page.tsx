import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ClientsMarquee } from "@/components/Marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import {
  mission,
  testimonial,
  values,
  vision,
  whatWeDo,
  whatWeDoSummary,
  whyWeDoIt,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section-space">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">What do we do?</span>
          </Reveal>
          <Reveal delay={.08}>
            <h2 className="mt-5 max-w-[9ch] text-[clamp(3.2rem,6vw,6rem)]">
              What do we do?
            </h2>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3">
            {whatWeDo.map((item, index) => (
              <RevealItem key={item.title}>
                <Link
                  href={item.href}
                  className="group relative block min-h-[34rem] overflow-hidden rounded-[2rem] bg-green-ink text-white shadow-[0_35px_90px_-50px_rgba(16,37,27,.8)]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width:1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                    <span className="mb-5 block text-[0.64rem] font-bold tracking-[0.2em] text-green-bright">
                      0{index + 1}
                    </span>
                    <h3 className="text-[2rem] leading-[.95]">{item.title}</h3>
                    <p className="mt-5 text-[0.83rem] leading-6 text-white/65">{item.body}</p>
                    <span className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-green-ink">
                      ↗
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-green-ink text-white">
        <div className="container-x grid lg:grid-cols-2">
          <div className="border-white/10 py-[clamp(5rem,9vw,8rem)] lg:border-r lg:pr-[clamp(2rem,6vw,6rem)]">
            <Reveal>
              <span className="eyebrow eyebrow-light">What do we do?</span>
            </Reveal>
            <div className="mt-10 space-y-7">
              {whatWeDoSummary.map((item, index) => (
                <Reveal key={item} delay={index * .06}>
                  <div className="flex gap-5 border-t border-white/10 pt-7">
                    <span className="font-serif text-3xl text-green-bright/60">0{index + 1}</span>
                    <p className="max-w-lg text-[0.95rem] leading-7 text-white/68">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 py-[clamp(5rem,9vw,8rem)] lg:border-t-0 lg:pl-[clamp(2rem,6vw,6rem)]">
            <Reveal>
              <span className="eyebrow eyebrow-light">Why do we do it?</span>
            </Reveal>
            <div className="mt-10 space-y-7">
              {whyWeDoIt.map((item, index) => (
                <Reveal key={item} delay={index * .05}>
                  <div className="group flex gap-5 border-t border-white/10 pt-7">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-green-bright transition-transform duration-500 group-hover:scale-150" />
                    <p className="max-w-lg text-[0.95rem] leading-7 text-white/68">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr_.9fr]">
            <Reveal>
              <article className="relative flex min-h-[31rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-sand p-8 sm:p-10">
                <span className="absolute right-6 top-1 font-serif text-[10rem] leading-none text-green-deep/[.06]">V</span>
                <span className="eyebrow">OUR VISION</span>
                <p className="relative mt-8 font-serif text-[clamp(1.7rem,3vw,2.55rem)] leading-[1.1] text-green-ink">
                  {vision}
                </p>
              </article>
            </Reveal>

            <Reveal delay={.08}>
              <article className="relative flex min-h-[31rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-green-deep p-8 text-white sm:p-10">
                <span className="absolute right-6 top-1 font-serif text-[10rem] leading-none text-white/[.06]">M</span>
                <span className="eyebrow eyebrow-light">OUR MISSION</span>
                <p className="relative mt-8 font-serif text-[clamp(1.55rem,2.6vw,2.2rem)] leading-[1.12] text-white/90">
                  {mission}
                </p>
              </article>
            </Reveal>

            <Reveal delay={.16}>
              <article className="surface-card min-h-[31rem] rounded-[2rem] p-8 sm:p-10">
                <span className="eyebrow">OUR VALUES</span>
                <ul className="mt-8 space-y-5">
                  {values.map((item, index) => (
                    <li key={item} className="flex gap-4 border-t border-line pt-5 text-[0.82rem] leading-6 text-muted">
                      <span className="font-serif text-xl text-green">0{index + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/50 py-10">
        <ClientsMarquee />
      </section>

      <section className="section-space relative overflow-hidden bg-sand">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-deep/10" />
        <div className="container-x relative text-center">
          <Reveal>
            <span className="eyebrow justify-center">Marching Towards Excellence...</span>
          </Reveal>
          <Reveal delay={.08}>
            <blockquote className="mx-auto mt-9 max-w-5xl font-serif text-[clamp(2.1rem,4.7vw,4.7rem)] italic leading-[1.04] tracking-[-.03em] text-green-ink">
              “{testimonial.quote}”
            </blockquote>
          </Reveal>
          <Reveal delay={.16}>
            <p className="mt-9 text-[0.68rem] font-bold tracking-[0.28em] text-green-deep">
              {testimonial.author}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
