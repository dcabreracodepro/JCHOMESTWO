import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export default function LegalPage({ label, title, updated, children }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="shell max-w-3xl py-16 sm:py-24">
        <span className="eyebrow">{label}</span>
        <h1 className="mt-4 font-heading text-[2.4rem] leading-[1.06] text-ink sm:text-5xl">{title}</h1>
        {updated ? (
          <p className="mt-4 font-body text-[12px] uppercase tracking-[0.18em] text-ink/45">
            Last updated {updated}
          </p>
        ) : null}
        <div className="mt-10 space-y-8 border-t border-ink/15 pt-10 text-[15px] leading-relaxed text-ink/75">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalBlock({ heading, children }) {
  return (
    <section>
      <h2 className="font-heading text-2xl text-ink">{heading}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}