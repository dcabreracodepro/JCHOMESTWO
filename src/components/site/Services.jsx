import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { services } from "@/lib/site-data";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-ink/15 bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionHead
          number="02."
          label="Services"
          title="Exclusive Guidance for Buyers, Sellers & Investors"
          intro="One agent for the whole move — whether it is a first home near Lake Eola or a portfolio of vacation properties by the parks."
        />

        <div className="mt-14 grid border-t border-ink/15 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal
              key={service.number}
              delay={i * 80}
              className={`border-b border-ink/15 py-9 md:py-12 ${
                i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
              }`}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="font-heading text-2xl leading-none text-clay">{service.number}.</span>
                <span className="font-body text-[10px] uppercase tracking-[0.22em] text-ink/40">
                  {service.label}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
                {service.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/65">{service.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}