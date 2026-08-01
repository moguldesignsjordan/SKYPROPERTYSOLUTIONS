import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { beforeAfter } from '../data/projects';
import { fadeInUp, revealOnce, staggerContainer } from './motion';

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const setFromClientX = useCallback((clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = (e) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => Math.max(0, p - step));
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => Math.min(100, p + step));
    }
    if (e.key === 'Home') setPos(0);
    if (e.key === 'End') setPos(100);
  };

  return (
    <section className="relative overflow-hidden bg-bg2 py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-accent-500/15 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...revealOnce}
          variants={staggerContainer}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
            Before &amp; After
          </motion.p>
          <motion.h2 variants={fadeInUp} className="display-2 mt-4 font-display text-fg">
            {beforeAfter.title}
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-5 text-lg text-fg2">
            {beforeAfter.scope}
          </motion.p>
        </motion.div>

        <motion.div
          {...revealOnce}
          variants={fadeInUp}
          ref={frameRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative mt-12 aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-line shadow-2xl sm:aspect-[16/10]"
        >
          {/* After sits underneath; before is clipped over it. */}
          <img
            src={beforeAfter.after.src}
            alt={beforeAfter.after.alt}
            width={1400}
            height={1050}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={beforeAfter.before.src}
              alt={beforeAfter.before.alt}
              width={1050}
              height={1400}
              loading="lazy"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>

          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
            Before
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-accent-500/90 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
            After
          </span>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            style={{ left: `${pos}%` }}
          />

          <button
            type="button"
            role="slider"
            aria-label="Drag to compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% before`}
            onKeyDown={onKeyDown}
            className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-black shadow-xl"
            style={{ left: `${pos}%` }}
          >
            <MoveHorizontal size={22} />
          </button>
        </motion.div>

        <p className="mt-4 text-center text-sm text-fg3">
          Drag the handle, or focus it and use the arrow keys.
        </p>
      </div>
    </section>
  );
}
