import { motion } from 'framer-motion';
import { processShots } from '../data/projects';
import { fadeInUp, revealOnce, staggerContainer } from './motion';

const steps = [
  {
    n: '01',
    title: 'Walkthrough & Estimate',
    body: "We look at the space, talk through what you actually want, and give you a written number with no surprises built into it.",
  },
  {
    n: '02',
    title: 'Demo & Rough-In',
    body: 'Floors get protected and dust gets contained. Framing, plumbing and electrical are done right before anything gets covered up.',
  },
  {
    n: '03',
    title: 'Finish Work',
    body: 'Tile, cabinets, counters, trim and paint. This is the part where the craftsmanship shows, so we build it to last instead of rushing it.',
  },
  {
    n: '04',
    title: 'Clean Site & Walkthrough',
    body: "We leave it clean and walk it with you. Nothing is finished until you say it is.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...revealOnce} variants={staggerContainer} className="max-w-2xl">
          <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
            How We Work
          </motion.p>
          <motion.h2 variants={fadeInUp} className="display-2 mt-4 font-display text-fg">
            We handle <span className="text-gradient">the messy part.</span>
          </motion.h2>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <motion.ol {...revealOnce} variants={staggerContainer} className="relative">
            {/* Vertical rail connecting the steps. */}
            <span className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-accent-500/60 via-line to-transparent" />
            {steps.map((s) => (
              <motion.li
                key={s.n}
                variants={fadeInUp}
                className="relative flex gap-6 pb-10 last:pb-0"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-elev font-display text-sm font-bold text-accent-500">
                  {s.n}
                </span>
                <div className="pt-2">
                  <h3 className="text-lg font-bold text-fg">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg2">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div {...revealOnce} variants={staggerContainer} className="space-y-5">
            {[processShots.dated, processShots.demo].map((shot, i) => (
              <motion.figure
                key={shot.src}
                variants={fadeInUp}
                className="overflow-hidden rounded-2xl border border-line"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover sm:h-72"
                />
                <figcaption className="bg-elev px-5 py-3 text-sm text-fg2">
                  {i === 0
                    ? 'Where we start.'
                    : 'Rough-in done right before anything gets covered.'}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
