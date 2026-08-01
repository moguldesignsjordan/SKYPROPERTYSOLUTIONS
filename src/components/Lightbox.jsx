import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose, onPrev, onNext]);

  const item = open ? items[index] : null;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex flex-col bg-bg/96 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <span className="text-sm font-medium text-fg3">
              {index + 1} / {items.length}
            </span>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close image viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full text-fg2 hover:bg-fg/10 hover:text-fg"
            >
              <X size={26} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onPrev}
              aria-label="Previous photo"
              className="absolute left-1 z-10 flex h-12 w-12 items-center justify-center rounded-full surface text-fg backdrop-blur transition-colors hover:bg-fg/15 sm:left-3"
            >
              <ChevronLeft size={26} />
            </button>

            <motion.img
              key={item.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={item.src}
              alt={item.alt}
              className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            />

            <button
              onClick={onNext}
              aria-label="Next photo"
              className="absolute right-1 z-10 flex h-12 w-12 items-center justify-center rounded-full surface text-fg backdrop-blur transition-colors hover:bg-fg/15 sm:right-3"
            >
              <ChevronRight size={26} />
            </button>
          </div>

          <div className="px-6 py-6 text-center" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-fg">{item.title}</h3>
            <p className="mx-auto mt-1 max-w-xl text-sm text-fg2">{item.caption}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
