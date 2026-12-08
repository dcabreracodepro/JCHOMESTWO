import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { process } from "@/lib/site-data";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-ink/15 bg-sand py-20 sm:py-28">
      <div className="shell">
        <SectionHead
          number="03."
          label="The Process"
          title="A Curated Portfolio of Homes"
          intro="Three clear steps from first conversation to keys in hand. No pressure, no guesswork, no waiting three days for a callback."
        />

        <div className="mt-14 grid gap-px bg-ink/15 md:grid-cols-3">
          {process.map((step, i) => (
            <Reveal key={step.number} delay={i * 90} className="bg-sand p-7 md:p-9">
              <span className="font-heading text-4xl leading-none text-ink/25">{step.number}</span>
              <h3 className="mt-6 font-heading text-[1.6rem] leading-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{step.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-ink/20 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg font-heading text-2xl leading-snug text-ink">
            Ready to see what the market looks like from the inside?
          </p>
          <a
            href="#booking"
            className="group inline-flex h-12 items-center gap-3 border border-ink bg-ink px-6 font-body text-[12px] font-medium uppercase tracking-[0.16em] text-background transition-colors duration-300 hover:bg-clay hover:border-clay"
          >
            Get a Free Consultation
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}