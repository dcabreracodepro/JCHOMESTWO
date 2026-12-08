import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { testimonials } from "@/lib/site-data";

export default function Testimonials() {
  return (
    <section className="border-t border-ink/15 bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionHead
          number="06."
          label="Testimonials"
          title="What My Clients Say"
          align="center"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((item, i) => (
            <Reveal key={item.name} delay={i * 90} className="flex h-full flex-col">
              <span className="font-heading text-[4.5rem] leading-[0.7] text-sand" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-4 flex-1 font-heading text-[1.35rem] leading-[1.45] text-ink sm:text-[1.45rem]">
                {item.quote}
              </blockquote>
              <footer className="mt-6 border-t border-ink/15 pt-4">
                <p className="font-body text-[13px] font-semibold tracking-[0.02em] text-ink">
                  {item.name}
                </p>
                <p className="mt-1 font-body text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  {item.detail}
                </p>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}