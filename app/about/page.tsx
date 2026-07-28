import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import {
  about,
  board,
  mission,
  values,
  vision,
  whatWeDoSummary,
  whyWeDoIt,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Jakhotia Group",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="ABOUT"
        eyebrow="About Jakhotia Group"
        title="About"
        subtitle={about.intro}
        image="/images/gallery/group.jpg"
      />

      <section className="section-space">
        <div className="container-x grid items-start gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/gallery/group.jpg"
                  alt="Jakhotia Group"
                  fill
                  sizes="(max-width:1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-ink/55 to-transparent" />
                <span className="absolute bottom-7 left-7 text-[0.67rem] font-bold uppercase tracking-[.24em] text-white">
                  About Jakhotia Group
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">About Jakhotia Group</span>
              <h2 className="mt-5 text-[clamp(3rem,5vw,5.2rem)]">About Jakhotia Group</h2>
              <p className="prose-copy mt-7">{about.intro}</p>
            </Reveal>

            <RevealGroup className="mt-10">
              {about.divisions.map((item, index) => (
                <RevealItem key={item}>
                  <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7">
                    <span className="font-serif text-3xl text-green/60">0{index + 1}</span>
                    <p className="text-[0.95rem] leading-7 text-muted">{item}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="section-space bg-sand">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">About Jakhotia Group Of companies</span>
            <p className="mt-8 max-w-5xl font-serif text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[1.14] text-green-ink">
              {about.company}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {about.infrastructure.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * .08}>
                <article
                  className={[
                    "surface-card h-full rounded-[1.7rem] p-7 sm:p-9",
                    index === about.infrastructure.length - 1 ? "md:col-span-2" : "",
                  ].join(" ")}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-serif text-4xl text-green/40">0{index + 1}</span>
                    <div>
                      <h3 className="text-3xl text-green-ink">{item.title}</h3>
                      <p className="prose-copy mt-5 whitespace-pre-line">{item.body}</p>
                      {"points" in item && item.points && (
                        <ul className="mt-6 grid gap-3 text-[0.86rem] text-muted sm:grid-cols-2">
                          {item.points.map((point) => (
                            <li key={point} className="border-t border-line pt-3">{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-5 grid overflow-hidden rounded-[1.7rem] border border-line bg-green-ink text-white sm:grid-cols-2 lg:grid-cols-3">
              {about.facilities.map((item, index) => (
                <div key={item} className="border-b border-r border-white/10 p-6">
                  <span className="mb-4 block font-serif text-2xl text-green-bright/70">0{index + 1}</span>
                  <p className="text-[0.82rem] leading-6 text-white/65">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">What We Do</span>
            <h2 className="mt-5 text-[clamp(3rem,5vw,5.2rem)]">What We Do</h2>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-2">
            {about.whatWeDo.map((item, index) => (
              <RevealItem key={item} className="bg-cream">
                <article className="h-full p-7 sm:p-9">
                  <span className="font-serif text-4xl text-green/45">0{index + 1}</span>
                  <p className="prose-copy mt-5">{item}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-space bg-green-ink text-white">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow eyebrow-light">Board of Management</span>
            <h2 className="mt-5 text-[clamp(3rem,5vw,5.2rem)]">Board of Management</h2>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((member) => (
              <RevealItem key={member.name}>
                <article className="group overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[.04]">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width:640px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-[1100ms] ease-premium group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-ink/70 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans text-[0.76rem] font-bold tracking-[.08em]">{member.name}</h3>
                    <p className="mt-2 text-[0.65rem] font-bold tracking-[.1em] text-green-bright">{member.role}</p>
                    <p className="mt-4 text-[0.72rem] text-white/45">{member.detail}</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="surface-card h-full rounded-[2rem] p-8 sm:p-10">
              <span className="eyebrow">What do we do?</span>
              <div className="mt-8 space-y-5">
                {whatWeDoSummary.map((item) => (
                  <p key={item} className="border-t border-line pt-5 text-[0.88rem] leading-7 text-muted">{item}</p>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal delay={.08}>
            <article className="h-full rounded-[2rem] bg-green-deep p-8 text-white sm:p-10">
              <span className="eyebrow eyebrow-light">Why do we do it?</span>
              <div className="mt-8 space-y-5">
                {whyWeDoIt.map((item) => (
                  <p key={item} className="border-t border-white/10 pt-5 text-[0.88rem] leading-7 text-white/65">{item}</p>
                ))}
              </div>
            </article>
          </Reveal>
        </div>

        <div className="container-x mt-5 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <article className="surface-card h-full rounded-[2rem] p-8">
              <span className="eyebrow">OUR VISION</span>
              <p className="mt-7 font-serif text-2xl leading-snug text-green-ink">{vision}</p>
            </article>
          </Reveal>
          <Reveal delay={.06}>
            <article className="surface-card h-full rounded-[2rem] p-8">
              <span className="eyebrow">OUR MISSION</span>
              <p className="mt-7 font-serif text-2xl leading-snug text-green-ink">{mission}</p>
            </article>
          </Reveal>
          <Reveal delay={.12}>
            <article className="surface-card h-full rounded-[2rem] p-8">
              <span className="eyebrow">OUR VALUES</span>
              <ul className="mt-7 space-y-3 text-[0.78rem] leading-6 text-muted">
                {values.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
