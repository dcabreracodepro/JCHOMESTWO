import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { img, spotlight } from "@/lib/site-data";

const photos = [
  { src: img.heroInterior, alt: "Sunlit Florida living room with floor-to-ceiling windows" },
  {
    src: img.heroSpotlight,
    alt: "Modern Mediterranean estate in Winter Park, Florida",
    spotlight: true,
  },
  { src: img.heroVilla, alt: "Mediterranean villa with a screened pool in Central Florida" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background" aria-label="Introduction">
      <div className="shell pt-12 sm:pt-16 md:pt-20">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow rise" style={{ animationDelay: "40ms" }}>
            Orlando · Winter Park · Lake Nona · Windermere
          </span>

          <h1
            className="rise mt-6 max-w-[900px] font-display text-[2.6rem] font-normal leading-[1.06] tracking-[-0.015em] text-ink sm:text-[3.4rem] lg:text-[4.4rem]"
            style={{ animationDelay: "120ms" }}
          >
            Stop Searching. Start Living in Central Florida.
          </h1>

          <p
            className="rise mt-6 max-w-[440px] text-[17px] leading-relaxed text-ink/70"
            style={{ animationDelay: "220ms" }}
          >
            Your Direct Path to the Orlando Home You Deserve.
          </p>

          <a
            href="#booking"
            className="rise group mt-9 inline-flex h-[48px] items-stretch overflow-hidden border border-clay bg-clay text-white transition-colors duration-200 hover:bg-claydeep"
            style={{ animationDelay: "320ms" }}
          >
            <span className="inline-flex items-center px-6 font-body text-[12px] font-medium uppercase tracking-[0.16em]">
              Contact Now
            </span>
            <span className="w-px self-stretch bg-white/40" aria-hidden="true" />
            <span className="inline-flex w-[46px] items-center justify-center">
              <ArrowUpRight
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 md:mt-16">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={i === 1 ? "translate-y-[clamp(0px,3.5vw,52px)]" : ""}
            >
              <figure
                className="rise relative m-0 h-[min(42vw,430px)] overflow-hidden rounded-t-[12px] bg-muted"
                style={{ animationDelay: `${180 + i * 110}ms` }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 h-full w-full"
                />
                {photo.spotlight ? (
                  <>
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-ink/75 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 bg-sage px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                      {spotlight.badge}
                    </span>
                    <figcaption className="absolute inset-x-3 top-12 text-left text-white">
                      <span className="block font-heading text-base leading-tight sm:text-xl">
                        {spotlight.name}
                      </span>
                      <span className="mt-1 block font-body text-[10px] uppercase tracking-[0.16em] text-white/85 sm:text-[11px]">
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