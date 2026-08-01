import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { fadeInUp, revealOnce, staggerContainer } from './motion';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-14 lg:flex-row lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full lg:w-1/2"
          >
            <div className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
            <img
              src="/work/double-vanity-granite.jpeg"
              alt="Floating double vanity with granite top and LED mirrors installed by Sky Property Solutions"
              width={1400}
              height={1050}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[420px] w-full rounded-3xl border border-line object-cover shadow-2xl sm:h-[500px]"
            />
            <div className="surface absolute -bottom-6 right-4 z-20 max-w-xs rounded-2xl bg-bg p-5 sm:-left-6 sm:right-auto">
              <div className="mb-2 flex items-center gap-3">
                <ShieldCheck className="text-emerald-500" size={26} />
                <span className="font-bold text-fg">Licensed &amp; Insured</span>
              </div>
              <p className="text-sm text-fg2">
                We take zero shortcuts. Your property is protected.
              </p>
            </div>
          </motion.div>

          <motion.div
            {...revealOnce}
            variants={staggerContainer}
            className="w-full lg:w-1/2"
          >
            <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
              About Us
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="display-2 mt-4 font-display text-fg"
            >
              Updating Detroit properties,
              <br />
              <span className="text-gradient">one project at a time.</span>
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              className="mt-7 space-y-5 text-lg leading-relaxed text-fg2"
            >
              <motion.p variants={fadeInUp}>
                Sky Property Solutions Inc helps homeowners, landlords, and small
                businesses upgrade their properties with dependable remodeling and
                repair services.
              </motion.p>
              <motion.p variants={fadeInUp}>
                Whether you need a bathroom refresh, a basement build-out, new flooring,
                or a full renovation, we bring craftsmanship, clear timelines, and
                respectful service to every job.
              </motion.p>
              <motion.blockquote
                variants={fadeInUp}
                className="rounded-2xl border-l-4 border-accent-500 bg-elev p-6"
              >
                <p className="font-semibold italic text-fg">
                  "Our goal is simple: professional workmanship, clean job sites, and
                  results that raise property value."
                </p>
              </motion.blockquote>
            </motion.div>

            <motion.a
              variants={fadeInUp}
              whileHover={{ x: 8 }}
              href="#quote"
              className="mt-9 inline-flex items-center gap-2 text-lg font-bold text-accent-500 transition-colors hover:text-accent-600"
            >
              Contact us for a consultation <ArrowRight size={22} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
