import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { listings } from "@/lib/site-data";

export default function Listings() {
  return (
    <section id="listings" className="scroll-mt-24 border-t border-ink/15 bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionHead
          number="01."
          label="Featured Listings"
          title="Discover Current Properties"
          intro="A small, deliberate collection across the neighborhoods I know best — each home chosen for how it actually lives, not just how it photographs."
        />

        <div className="mt-14 space-y-0">
          {listings.map((listing, index) => (
            <Reveal key={listing.number} delay={index * 60}>
              <article className="grid items-stretch gap-6 border-t border-ink/15 py-10 md:grid-cols-12 md:gap-10 md:py-14">
                <div className={`md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <a href="#booking" className="group block overflow-hidden rounded-sm">
                    <div className="relative h-[260px] w-full overflow-hidden sm:h-[360px] md:h-[420px]">
                      <Image
                        src={listing.image}
                        alt={`${listing.title} in ${listing.location}`}
                        className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-3 top-3 border border-white/40 bg-ink/60 px-2.5 py-1 font-body text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                        {listing.soul}
                      </span>
                    </div>
                  </a>
                </div>

                <div
                  className={`flex flex-col justify-between md:col-span-5 ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-heading text-2xl leading-none text-clay">
                        {listing.number}
                      </span>
                      <span className="eyebrow">{listing.location}</span>
                    </div>
                    <h3 className="mt-4 font-heading text-[1.9rem] leading-tight text-ink sm:text-4xl">
                      {listing.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/65">
                      {listing.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/15 pt-5 font-body text-[12px] uppercase tracking-[0.14em] text-ink/70">
                    <span>{listing.beds}</span>
                    <span className="text-ink/25">|</span>
                    <span>{listing.baths}</span>
                    <span className="text-ink/25">|</span>
                    <span>{listing.sqft}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}