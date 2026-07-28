import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Page not found",
  description: "It looks like that page no longer exists.",
};

export default function CareersPage() {
  return (
    <section className="relative grid min-h-[78svh] place-items-center overflow-hidden bg-sand px-6 pb-24 pt-44 text-center">
      <div className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-deep/10" />
      <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-deep/10" />
      <Reveal className="relative">
        <p className="font-serif text-[clamp(7rem,20vw,15rem)] leading-[.65] text-green-deep/[.07]">404</p>
        <h1 className="mt-8 text-[clamp(3.5rem,7vw,7rem)] text-green-ink">Oops!!</h1>
        <p className="mx-auto mt-7 max-w-xl text-[0.95rem] leading-7 text-muted">
          It looks like that page no longer exists. Would you like to go to{" "}
          <Link href="/" className="font-semibold text-green-deep underline decoration-green/40 underline-offset-4">
            Homepage
          </Link>{" "}
          instead?
        </p>
      </Reveal>
    </section>
  );
}
