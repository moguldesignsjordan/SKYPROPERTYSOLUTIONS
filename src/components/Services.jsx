import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { services } from '../data/company';
import { fadeInUp, revealOnce, staggerContainer, scaleIn } from './motion';

// The two flagship trades get a photo-backed feature cell in the bento grid.
const featured = [
  {
    label: 'Kitchens & Full Remodels',
    src: '/work/kitchen-olive-quartz.jpeg',
    alt: 'Remodeled kitchen with olive cabinetry and quartz countertops',
    blurb: 'Cabinets, counters, backsplash, flooring and lighting, managed start to finish.',
  },
  {
    label: 'Bathroom Remodels',
    src: '/work/white-tile-shower-bench.jpeg',
    alt: 'Custom tiled shower with a built-in bench',
    blurb: 'Custom tile, curbless showers, vanities and fixtures. This is our strongest trade.',
  },
];

export default function Services() {
  const rest = services.filter((s) => !featured.some((f) => f.label === s));

  return (
    <section id="services" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...revealOnce} variants={staggerContainer} className="max-w-2xl">
          <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
            Services
          </motion.p>
          <motion.h2 variants={fadeInUp} className="display-2 mt-4 font-display text-fg">
            One crew, <span className="text-gradient">the whole scope.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-5 text-lg text-fg2">
            Full remodels down to minor repairs, residential and commercial, across
            Metro Detroit.
          </motion.p>
        </motion.div>

        <motion.div
          {...revealOnce}
          variants={staggerContainer}
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          {featured.map((f) => (
            <motion.article
              key={f.label}
              variants={scaleIn}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-line"
            >
              <img
                src={f.src}
                alt={f.alt}
                width={1050}
                height={1400}
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-2xl font-bold text-white">{f.label}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">
                  {f.blurb}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.ul
          {...revealOnce}
          variants={staggerContainer}
          className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {rest.map((s) => (
            <motion.li
              key={s}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-fg/[0.06]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 transition-colors group-hover:bg-accent-500">
                <CheckCircle2
                  size={19}
                  className="text-accent-500 transition-colors group-hover:text-white"
                />
              </span>
              <span className="font-medium text-fg">{s}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
