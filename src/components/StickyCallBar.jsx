import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, FileText } from 'lucide-react';
import { company } from '../data/company';

export default function StickyCallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="grid grid-cols-3">
            <a
              href={company.phoneHref}
              className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-fg"
            >
              <Phone size={19} className="text-accent-500" />
              <span className="text-xs font-semibold">Call</span>
            </a>
            <a
              href={company.smsHref}
              className="flex min-h-[60px] flex-col items-center justify-center gap-1 border-x border-line text-fg"
            >
              <MessageSquare size={19} className="text-accent-500" />
              <span className="text-xs font-semibold">Text</span>
            </a>
            <a
              href="#quote"
              className="flex min-h-[60px] flex-col items-center justify-center gap-1 bg-accent-600 text-white"
            >
              <FileText size={19} />
              <span className="text-xs font-semibold">Free Quote</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
