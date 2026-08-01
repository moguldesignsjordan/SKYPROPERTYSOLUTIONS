import { useEffect, useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { company } from '../data/company';
import ThemeToggle from './ThemeToggle';
import { EASE } from './motion';

const links = [
  { href: '#work', label: 'Our Work' },
  { href: '#cabinets', label: 'Cabinets' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#quote', label: 'Free Quote' },
];

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while the full-screen menu is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-bg/85 py-2 backdrop-blur-xl'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-baseline gap-1.5 font-display">
            <span className="text-lg font-extrabold tracking-tight text-fg sm:text-xl">
              SKY PROPERTY
            </span>
            <span className="text-gradient text-lg font-extrabold tracking-tight sm:text-xl">
              SOLUTIONS
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 4).map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-fg2 transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            ))}
            <ThemeToggle />
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href={company.phoneHref}
              className="flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-500/25 transition-colors hover:bg-accent-600"
            >
              <Phone size={16} />
              {company.phone}
            </motion.a>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(true)}
              className="-mr-2 flex h-11 w-11 items-center justify-center text-fg"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-bg/97 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex h-16 items-center justify-end px-4 sm:px-6">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center text-fg"
                aria-label="Close menu"
                autoFocus
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-2 px-6 pt-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5, ease: EASE }}
                  className="border-b border-line py-4 text-3xl font-bold tracking-tight text-fg"
                >
                  {l.label}
                </motion.a>
              ))}

              <motion.a
                href={company.phoneHref}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5, ease: EASE }}
                className="mt-8 flex items-center justify-center gap-3 rounded-2xl bg-accent-500 px-6 py-5 text-xl font-bold text-white"
              >
                <Phone size={22} />
                Call {company.phone}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
