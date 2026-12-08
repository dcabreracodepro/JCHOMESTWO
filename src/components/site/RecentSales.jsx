import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { recentSales } from "@/lib/site-data";

export default function RecentSales() {
  return (
    <section id="sales" className="scroll-mt-24 border-t border-ink/15 bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionHead
          number="05."
          label="Recent Sales"
          title="Recently Closed Around Orlando"
          intro="A look at homes that have recently found their people — details shown, prices kept private."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentSales.map((sale, i) => (
            <Reveal key={sale.title} delay={i * 80}>
              <article className="group border border-ink/15">
                <div className="relative h-[230px] overflow-hidden">
                  <Image
                    src={sale.image}
                    alt={`${sale.title} in ${sale.location}`}
                    className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 bg-sage px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                    {sale.tag}
                  </span>
                </div>
                <div className="p-5">
                  <p className="eyebrow">{sale.location}</p>
                  <h3 className="mt-2 font-heading text-2xl leading-tight text-ink">{sale.title}</h3>
                  <p className="mt-3 border-t border-ink/15 pt-3 font-body text-[11px] uppercase tracking-[0.14em] text-ink/60">
                    {sale.specs}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}