import Reveal from "@/components/site/Reveal";

export default function SectionHead({ number, label, title, intro, align = "left" }) {
  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "grid gap-6 md:grid-cols-12 md:items-end"
      }
    >
      <div className={align === "center" ? "" : "md:col-span-7"}>
        <div
          className={
            align === "center"
              ? "flex items-center justify-center gap-4"
              : "flex items-center gap-4"
          }
        >
          <span className="font-heading text-3xl leading-none text-clay">{number}</span>
          <span className="eyebrow">{label}</span>
        </div>
        <h2 className="mt-5 font-heading text-[2.15rem] leading-[1.08] tracking-[-0.01em] text-ink sm:text-5xl">
          {title}
        </h2>
      </div>
      {intro ? (
        <p
          className={
            align === "center"
              ? "mx-auto mt-5 max-w-xl text-ink/65"
              : "mt-4 max-w-md text-ink/65 md:col-span-5 md:mt-0"
          }
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}