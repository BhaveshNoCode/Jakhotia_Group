import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function PageHero({
  title,
  image,
  crumb,
  eyebrow,
  subtitle,
}: {
  title: string;
  image: string;
  crumb?: string;
  eyebrow?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative flex min-h-[68svh] items-end overflow-hidden bg-green-ink pb-[clamp(4rem,7vw,6rem)] pt-40 text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,19,11,.9)_0%,rgba(6,20,12,.55)_55%,rgba(5,13,8,.18)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />
      <div className="absolute -bottom-48 -right-20 h-[34rem] w-[34rem] rounded-full border border-white/10" />
      <div className="absolute -bottom-24 right-12 h-[23rem] w-[23rem] rounded-full border border-white/10" />

      <div className="container-x relative z-10">
        {crumb && (
          <Reveal>
            <nav className="mb-8 flex items-center gap-3 text-[0.64rem] font-bold uppercase tracking-[0.24em] text-white/55">
              <Link href="/" className="transition-colors hover:text-green-bright">HOME</Link>
              <span className="h-px w-7 bg-white/30" />
              <span className="text-green-bright">{crumb}</span>
            </nav>
          </Reveal>
        )}
        {eyebrow && (
          <Reveal delay={.06}>
            <span className="eyebrow eyebrow-light">{eyebrow}</span>
          </Reveal>
        )}
        <Reveal delay={.12}>
          <h1 className="mt-5 max-w-[13ch] font-serif text-[clamp(3.4rem,7vw,7rem)] font-medium leading-[.88] tracking-[-.045em]">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={.2}>
            <p className="mt-6 max-w-2xl text-[0.98rem] leading-7 text-white/70">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
