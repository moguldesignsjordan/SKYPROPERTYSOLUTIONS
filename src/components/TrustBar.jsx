import { motion } from 'framer-motion';
import { ShieldCheck, Building2, ClipboardCheck, MapPin } from 'lucide-react';
import { fadeInUp, staggerContainer, revealOnce } from './motion';

const items = [
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: Building2, label: 'Residential & Commercial' },
  { icon: ClipboardCheck, label: 'Free Estimates' },
  { icon: MapPin, label: 'Serving Metro Detroit' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-line bg-bg2">
      <motion.ul
        {...revealOnce}
        variants={staggerContainer}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8"
      >
        {items.map(({ icon: Icon, label }) => (
          <motion.li
            key={label}
            variants={fadeInUp}
            className="flex items-center gap-3 px-2 py-3 lg:justify-center"
          >
            <Icon className="shrink-0 text-accent-500" size={20} />
            <span className="text-sm font-semibold text-fg">{label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
