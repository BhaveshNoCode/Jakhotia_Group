import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { contactOffices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Jakhotia Group",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="CONTACT"
        eyebrow="CONTACT US"
        title="Contact"
        image="/images/business/kma.jpg"
      />

      <section className="section-space">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">CONTACT US</span>
            <h2 className="mt-5 text-[clamp(3.2rem,6vw,6rem)]">CONTACT US</h2>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-2">
            {contactOffices.map((office, index) => (
              <RevealItem key={office.name} className={index === 0 ? "lg:col-span-2" : ""}>
                <article
                  className={[
                    "relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-10",
                    index === 0 ? "bg-green-ink text-white" : "surface-card",
                  ].join(" ")}
                >
                  {index === 0 && (
                    <>
                      <span className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
                      <span className="absolute right-6 top-8 font-serif text-[8rem] leading-none text-white/[.04]">J</span>
                    </>
                  )}
                  <span
                    className={[
                      "block text-[0.64rem] font-bold uppercase tracking-[.22em]",
                      index === 0 ? "text-green-bright" : "text-green",
                    ].join(" ")}
                  >
                    0{index + 1}
                  </span>
                  <h3 className="relative mt-6 text-[clamp(2rem,3.5vw,3.4rem)]">{office.name}</h3>
                  <address
                    className={[
                      "relative mt-7 not-italic text-[0.9rem] leading-7",
                      index === 0 ? "text-white/65" : "text-muted",
                    ].join(" ")}
                  >
                    {office.lines.map((line) => <span key={line} className="block">{line}</span>)}
                    <a
                      href={`tel:${office.phone.replace(/[^\d]/g, "")}`}
                      className={[
                        "mt-5 block font-semibold transition-colors",
                        index === 0 ? "text-white hover:text-green-bright" : "text-green-ink hover:text-green",
                      ].join(" ")}
                    >
                      Phone – {office.phone}
                    </a>
                    {"website" in office && office.website && (
                      <a href="https://www.jakhotiagroup.com" className="mt-1 block text-green-bright">
                        Website: {office.website}
                      </a>
                    )}
                    {"email" in office && office.email && (
                      <a href={`mailto:${office.email}`} className="mt-1 block text-green-bright">
                        Email: {office.email}
                      </a>
                    )}
                  </address>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
