import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { projects, CATEGORIES } from '../data/projects';
import { fadeInUp, revealOnce, staggerContainer } from './motion';
import Lightbox from './Lightbox';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const triggerRef = useRef(null);

  const shown = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((p) => p.category.includes(filter)),
    [filter]
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i - 1 + shown.length) % shown.length),
    [shown.length]
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i + 1) % shown.length),
    [shown.length]
  );

  return (
    <section id="work" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...revealOnce} variants={staggerContainer} className="max-w-2xl">
          <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
            Our Work
          </motion.p>
          <motion.h2 variants={fadeInUp} className="display-2 mt-4 font-display text-fg">
            Real jobs. <span className="text-gradient">Real finishes.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-5 text-lg text-fg2">
            Every photo below is our own crew's work in Metro Detroit homes. No stock
            photos, no borrowed portfolios.
          </motion.p>
        </motion.div>

        <motion.div
          {...revealOnce}
          variants={fadeInUp}
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by type"
        >
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setFilter(c.id);
                  setOpenIndex(null);
                }}
                aria-pressed={active}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active ? 'text-white' : 'text-fg2 hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-accent-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {!active && <span className="surface absolute inset-0 rounded-full" />}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* CSS columns masonry keeps the portrait/landscape mix from leaving gaps. */}
        <motion.div layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.button
                key={p.src}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.24) }}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpenIndex(i);
                }}
                className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-elev text-left"
                aria-label={`View larger: ${p.title}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  {/* Photo captions always sit on a dark scrim, in both themes. */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 size={16} />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    {/* Caption is always visible on touch, hover-revealed on desktop. */}
                    <p className="mt-1 max-h-24 overflow-hidden text-sm leading-snug text-white/80 transition-all duration-500 sm:max-h-0 sm:group-hover:max-h-24">
                      {p.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        items={shown}
        index={openIndex}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </section>
  );
}
