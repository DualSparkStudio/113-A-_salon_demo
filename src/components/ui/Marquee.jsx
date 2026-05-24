import { motion } from 'framer-motion';

export default function Marquee({
  items,
  speed = 28,
  className = '',
  direction = 'left',
}) {
  const text = items.join('  ·  ');
  const duplicated = `${text}  ·  ${text}  ·  ${text}`;

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{ x: direction === 'left' ? ['0%', '-33.33%'] : ['-33.33%', '0%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        <span className="inline-block px-4 text-xs md:text-sm tracking-[0.35em] uppercase text-luxury-cream font-medium">
          {duplicated}
        </span>
      </motion.div>
    </div>
  );
}
