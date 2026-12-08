import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { img, spotlight } from "@/lib/site-data";

const photos = [
  { src: img.heroInterior, alt: "Sunlit Florida living room with floor-to-ceiling windows" },
  { src: img.heroSpotlight, alt: "Modern Mediterranean estate in Winter Park, Florida", spotlight: true },
  { src: img.heroVilla, alt: "Mediterranean villa with screened pool in Central Florida" },
];

export default function Hero() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const rise = (delay) => ({
    transitionDelay: `${delay}ms`,
  });

  return (
    <section className="relative overflow-hidden bg-background" aria-label="Introduction">
      <div className="shell pt-12 sm:pt-16 md:pt-20">
        <div className="flex flex-col items-center text-center">
          <span
            className={`eyebrow transition-all duration-700 ease-out motion-reduce:transition-none ${
              entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={rise(40)}
          >
            Orlando · Winter Park · Lake Nona · Windermere
          </span>

          <h1
            className={`mt-6 max-w-[900px] font-heading text-[2.6rem] font-normal leading-[1.06] tracking-[-0.015em] text-ink transition-all duration-700 ease-out motion-reduce:transition-none sm:text-[3.4rem] lg:text-[4.4rem] ${
              entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={rise(120)}
          >
            Stop Searching. Start Living in Central Florida.
          </h1>

          <p
            className={`mt-6 max-w-[430px] text-[17px] leading-relaxed text-ink/70 transition-all duration-700 ease-out motion-reduce:transition-none ${
              entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={rise(220)}
          >
            Your Direct Path to the Orlando Home You Deserve.
          </p>

          <a
            href="#booking"
            className={`group mt-8 inline-flex h-[46px] items-stretch overflow-hidden border border-ink/80 bg-clay text-white transition-all duration-700 ease-out hover:bg-claydeep motion-reduce:transition-none ${
              entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={rise(320)}
          >
            <span className="inline-flex items-center px-6 text-[13px] font-medium uppercase tracking-[0.14em]">
              Contact Now
            </span>
            <span className="w-px self-stretch bg-white/40" aria-hidden="true" />
            <span className="inline-flex w-[46px] items-center justify-center">
              <ArrowUpRight
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.4}
              />
            </span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 md:mt-16">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
                i === 1 ? "translate-y-[clamp(0px,4vw,56px)]" : ""
              } ${entered ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: `${420 + i * 120}ms` }}
            >
              <figure className="relative m-0 h-[min(42vw,430px)] overflow-hidden rounded-t-[12px] bg-muted">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 h-full w-full"
                />
                {photo.spotlight ? (
                  <>
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-ink/70 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 bg-sage px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                      {spotlight.badge}
                    </span>
                    <figcaption className="absolute inset-x-3 top-12 text-left text-white">
                      <span className="block font-heading text-base leading-tight sm:text-xl">
                        {spotlight.name}
                      </span>
                      <span className="mt-1 block font-body text-[10px] uppercase tracking-[0.16em] text-white/80 sm:text-[11px]">
                        {spotlight.location}
                      </span>
                      <span className="mt-2 hidden font-body text-[11px] tracking-[0.06em] text-white/90 sm:block">
                        {spotlight.specs}
                      </span>
                    </figcaption>
                  </>
                ) : null}
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}