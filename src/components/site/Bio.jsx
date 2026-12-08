import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { img, site } from "@/lib/site-data";

export default function Bio() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-ink/15 bg-background py-20 sm:py-28">
      <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className="md:col-span-5">
          <div className="relative">
            <div className="absolute -bottom-6 -right-4 hidden h-full w-full bg-sand md:block" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-t-[140px]">
              <Image
                src={img.portrait}
                alt="Jackie Chang, Orlando real estate agent"
                className="h-[420px] w-full sm:h-[520px]"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7" delay={100}>
          <div className="flex items-center gap-4">
            <span className="font-heading text-3xl leading-none text-clay">04.</span>
            <span className="eyebrow">Meet Jackie Chang</span>
          </div>
          <h2 className="mt-5 font-heading text-[2.15rem] leading-[1.08] text-ink sm:text-5xl">
            Honest guidance, deep neighborhood insight, clear results.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ink/70">
            Hello! My mission is simple: get you into the right Orlando home, faster. I cut through the
            noise of the Central Florida market, focusing on honest guidance, deep neighborhood insight,
            and clear results — whether you're buying a lakefront family home, relocating to Winter Park,
            or investing in Lake Nona.
          </p>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink/70">
            Born and raised around Central Florida, I've spent more than a decade walking these streets
            with buyers, sellers and investors — from the brick bungalows of Thornton Park to the new
            construction corridors of Lake Nona and Horizon West.
          </p>

          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink/70">
            Most of my clients have bought or sold before — they know what a transaction should feel
            like, and they tell me the difference is having someone who picks up the phone. Our work
            together is available in English and Spanish.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/15 pt-7 sm:grid-cols-4">
            <div>
              <dt className="eyebrow">Experience</dt>
              <dd className="mt-2 font-heading text-2xl text-ink">10+ Years</dd>
            </div>
            <div>
              <dt className="eyebrow">Neighborhoods</dt>
              <dd className="mt-2 font-heading text-2xl text-ink">6 Core Areas</dd>
            </div>
            <div>
              <dt className="eyebrow">Languages</dt>
              <dd className="mt-2 font-heading text-2xl text-ink">English &amp; Spanish</dd>
            </div>
            <div>
              <dt className="eyebrow">Based In</dt>
              <dd className="mt-2 font-heading text-2xl text-ink">{site.market}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}