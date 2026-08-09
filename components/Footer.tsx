import Link from "next/link";
import Image from "next/image";
import { footerOffices, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-green-ink text-white">
      <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/5" />

      <div className="container-x relative py-16 md:py-20">
        <div className="mb-14 grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-4">
              <span className="relative h-16 w-16 overflow-hidden rounded-full bg-white">
                <Image src={site.logo} alt="Jakhotia Group" fill sizes="64px" className="translate-y-[20%] scale-[1.75] object-contain" />
              </span>
              <span>
                <b className="block font-serif text-3xl leading-none">Jakhotia</b>
                <small className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.42em] text-green-bright">Group</small>
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm text-white/55">{site.tagline}</p>
          </div>

          <nav className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3" aria-label="Footer navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[0.68rem] font-bold tracking-[0.12em] text-white/65 transition-colors hover:text-green-bright"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {footerOffices.map((office) => (
            <section key={office.name} className="border-l border-white/15 pl-5">
              <h2 className="font-sans text-[0.68rem] font-bold uppercase leading-relaxed tracking-[0.12em] text-gold-soft">
                {office.name}
              </h2>
              <div className="mt-4 text-[0.78rem] leading-6 text-white/55">
                <p>Phone: {office.phone}</p>
                <p>Fax:</p>
                <p>
                  Email:{" "}
                  <a className="transition-colors hover:text-white" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
                <p>Adress: {office.address}</p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-[0.68rem] text-white/45">
          <span>Powered by Jakhotia Group</span>
          <span>© 2016 Jakhotia Group All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
