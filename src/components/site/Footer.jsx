import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Monogram } from "@/components/site/Header";
import { site } from "@/lib/site-data";

const socialLinks = [
  { label: "Instagram", href: site.socials.instagram, Icon: Instagram },
  { label: "Facebook", href: site.socials.facebook, Icon: Facebook },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/20 bg-sand">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram className="border-ink/40" />
              <span>
                <span className="block font-heading text-2xl leading-none text-ink">
                  {site.name}
                </span>
                <span className="mt-1 block font-body text-[10px] uppercase tracking-[0.24em] text-ink/55">
                  {site.role}
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ink/70">
              Helping buyers, sellers and investors find the right home across Orlando, Winter Park,
              Lake Nona, Windermere, Dr. Phillips and Kissimmee.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-sand"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2 text-[14px] text-ink/75">
              {[
                { label: "Properties", href: "/#listings" },
                { label: "Services", href: "/#services" },
                { label: "Process", href: "/#process" },
                { label: "About Jackie", href: "/#about" },
                { label: "Recent Sales", href: "/#sales" },
                { label: "Book a Call", href: "/#booking" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-clay">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-2 text-[14px] text-ink/75">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-clay">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-clay">
                  {site.email}
                </a>
              </li>
              <li className="pt-2 leading-relaxed">{site.office}</li>
            </ul>

            <div className="mt-6 border-t border-ink/20 pt-4 text-[12px] leading-relaxed text-ink/65">
              <p>{site.brokerage}</p>
              <p>{site.license}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/25 pt-6 text-[12px] text-ink/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {site.name}. All rights reserved. Equal Housing Opportunity.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-clay">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-clay">
              Terms &amp; Conditions
            </Link>
            <Link to="/accessibility" className="transition-colors hover:text-clay">
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}