import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink, Phone } from 'lucide-react';
import { showrooms, mapsUrl, cabinetSteps } from '../data/showrooms';
import { company } from '../data/company';
import { fadeInUp, revealOnce, staggerContainer } from './motion';

export default function Cabinets() {
  return (
    <section id="cabinets" className="relative overflow-hidden bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-start lg:gap-20">
          <motion.div {...revealOnce} variants={staggerContainer}>
            <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
              Cabinet Selection
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="display-2 mt-4 font-display text-fg"
            >
              Pick your cabinets <span className="text-gradient">in person.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="mt-5 text-lg text-fg2">
              Cabinets set the tone and the budget for the whole kitchen. We take you
              through three local galleries so you can open the doors and compare
              finishes before you commit. Then our crew installs what you picked.
            </motion.p>

            <motion.ol variants={staggerContainer} className="mt-10 space-y-6">
              {cabinetSteps.map((step, i) => (
                <motion.li key={step.title} variants={fadeInUp} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent-500/40 bg-accent-500/10 text-sm font-bold text-accent-500">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-fg">{step.title}</h3>
                    <p className="mt-1 text-fg2">{step.body}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>

            <motion.a
              variants={fadeInUp}
              href={company.phoneHref}
              className="mt-10 inline-flex items-center gap-2.5 rounded-xl bg-accent-500 px-7 py-4 font-bold text-white transition-colors hover:bg-accent-600"
            >
              <Phone size={18} />
              Schedule a Gallery Visit
            </motion.a>
          </motion.div>

          <motion.div {...revealOnce} variants={staggerContainer} className="space-y-4">
            <motion.h3
              variants={fadeInUp}
              className="text-sm font-semibold uppercase tracking-widest text-fg3"
            >
              Three Galleries We Work With
            </motion.h3>

            {showrooms.map((s) => (
              <motion.a
                key={s.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                href={mapsUrl(s.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="surface group block rounded-2xl p-6 transition-colors hover:bg-fg/[0.06]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-lg font-bold text-fg">{s.name}</h4>
                  <ExternalLink
                    size={17}
                    className="mt-1 shrink-0 text-fg3 transition-colors group-hover:text-accent-500"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-fg2">{s.focus}</p>
                <div className="mt-4 space-y-1.5 text-sm text-fg2">
                  <span className="flex items-center gap-2">
                    <MapPin size={15} className="shrink-0 text-accent-500" />
                    {s.address}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={15} className="shrink-0 text-accent-500" />
                    {s.hours}
                  </span>
                </div>
              </motion.a>
            ))}

            <motion.p variants={fadeInUp} className="pt-2 text-sm text-fg3">
              Not sure which one fits your budget? Call us first and we'll point you to
              the right one.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
