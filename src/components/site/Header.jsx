import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/lib/site-data";

const navLinks = [
  { label: "Properties", href: "/#listings", number: "01" },
  { label: "Services", href: "/#services", number: "02" },
  { label: "Process", href: "/#process", number: "03" },
  { label: "About Jackie", href: "/#about", number: "04" },
  { label: "Recent Sales", href: "/#sales", number: "05" },
  { label: "Book a Call", href: "/#booking", number: "06" },
];

export function Monogram({ className = "" }) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center border border-ink/30 font-heading text-lg leading-none tracking-[0.02em] text-ink ${className}`}
      aria-hidden="true"
    >
      JC
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/15 bg-background/90 backdrop-blur-md">
        <div className="shell flex h-[74px] items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3" aria-label="Jackie Chang, home">
            <Monogram />
            <span className="hidden sm:block">
              <span className="block font-heading text-lg leading-none tracking-[-0.01em] text-ink">
                Jackie Chang
              </span>
              <span className="mt-1 block font-body text-[10px] uppercase tracking-[0.24em] text-ink/50">
                Orlando Real Estate
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/#booking"
              className="group inline-flex h-11 items-center gap-2 border border-clay bg-clay px-4 text-[13px] font-medium tracking-[0.06em] text-white transition-colors duration-300 hover:bg-claydeep sm:px-5"
            >
              <span className="hidden sm:inline">Get a Free Consultation</span>
              <span className="sm:hidden">Free Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-background"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-ink/40"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-ink/15 bg-background px-6 pb-8 pt-6 sm:px-9"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.22, 0.61, 0.36, 1], duration: 0.45 }}
              aria-label="Main menu"
            >
              <div className="flex items-center justify-between">
                <Monogram />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-background"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <ul className="mt-10 flex-1">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-ink/15">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between py-4"
                    >
                      <span className="font-heading text-[1.7rem] leading-none text-ink transition-colors group-hover:text-clay">
                        {link.label}
                      </span>
                      <span className="font-body text-[11px] tracking-[0.2em] text-ink/40">
                        {link.number}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2 font-body text-sm text-ink/70">
                <a href={site.phoneHref} className="block hover:text-clay">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="block hover:text-clay">
                  {site.email}
                </a>
                <p className="pt-2 text-[11px] uppercase tracking-[0.2em] text-ink/40">
                  {site.market}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}