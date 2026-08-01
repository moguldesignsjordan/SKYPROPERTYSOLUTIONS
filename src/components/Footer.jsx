import { Phone, Mail, ArrowRight } from 'lucide-react';
import { company } from '../data/company';

const links = [
  { href: '#work', label: 'Our Work' },
  { href: '#cabinets', label: 'Cabinet Selection' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#quote', label: 'Get a Quote' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg2 pb-28 pt-16 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-line pb-12 md:grid-cols-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-fg">
              SKY PROPERTY <span className="text-gradient">SOLUTIONS</span>
            </h2>
            <p className="mt-4 leading-relaxed text-fg2">{company.tagline}</p>
            <span className="surface mt-6 flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm text-fg2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Serving {company.areaServed}
            </span>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-fg3">
              Contact
            </h3>
            <a
              href={company.phoneHref}
              className="group mt-5 flex items-center gap-3 text-fg2 transition-colors hover:text-fg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/10 transition-colors group-hover:bg-accent-500">
                <Phone size={16} className="text-accent-500 group-hover:text-white" />
              </span>
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="group mt-3 flex items-center gap-3 break-all text-fg2 transition-colors hover:text-fg"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 transition-colors group-hover:bg-accent-500">
                <Mail size={16} className="text-accent-500 group-hover:text-white" />
              </span>
              {company.email}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-fg3">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="flex items-center gap-2 text-fg2 transition-colors hover:text-accent-500"
                  >
                    <ArrowRight size={14} />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-8 text-center text-sm text-fg3">
          &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
