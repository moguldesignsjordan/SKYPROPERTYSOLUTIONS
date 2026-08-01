import { motion, useReducedMotion } from 'framer-motion';
import { Phone, ArrowDown } from 'lucide-react';
import { company } from '../data/company';
import { fadeInUp, staggerContainer } from './motion';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg pt-24 pb-16"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/work/master-bath-hex-shower.jpeg"
          alt="Custom hexagon tile walk-in shower built by Sky Property Solutions"
          width={1050}
          height={1400}
          fetchPriority="high"
          className={`h-full w-full object-cover object-center ${
            reduceMotion ? '' : 'animate-ken-burns'
          }`}
        />
        {/* Two-layer scrim so the copy stays readable in either theme. */}
        <div className="scrim-side absolute inset-0" />
        <div className="scrim-bottom absolute inset-0" />
      </div>

      <div className="pointer-events-none absolute -left-32 top-1/3 z-0 h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-3xl"
        >
          <motion.h1 variants={fadeInUp} className="display-1 font-display text-fg">
            Remodeling
            <br />
            <span className="text-gradient">Done Right.</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-7 max-w-xl text-lg leading-relaxed text-fg2 sm:text-xl"
          >
            Kitchens, baths, basements and full renovations for homeowners, landlords
            and small businesses around {company.areaServed}. You get straight answers,
            a clean job site, and work that holds up.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={company.phoneHref}
              className="flex items-center justify-center gap-2.5 rounded-xl bg-accent-500 px-8 py-4 text-base font-bold text-white shadow-[0_0_40px_-8px] shadow-accent-500/60 transition-colors hover:bg-accent-600"
            >
              <Phone size={19} />
              Call for a Free Quote
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#work"
              className="surface flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold text-fg transition-colors hover:bg-fg/10"
            >
              See Our Work
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#work"
        aria-label="Scroll to our work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-fg3 transition-colors hover:text-fg md:block"
      >
        <motion.span
          animate={reduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown size={26} />
        </motion.span>
      </motion.a>
    </header>
  );
}
