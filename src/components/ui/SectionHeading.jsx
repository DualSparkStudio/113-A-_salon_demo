import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

export default function SectionHeading({ label, title, subtitle, align = 'center' }) {
  const [ref, inView] = useInView();

  const alignClass =
    align === 'center' ? 'text-center mx-auto' : align === 'left' ? 'text-left' : 'text-right';

  return (
    <motion.div
      ref={ref}
      className={`max-w-2xl mb-16 ${alignClass}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className="inline-block text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          {label}
        </span>
      )}
      <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-semibold text-luxury-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-luxury-cream/70 text-base md:text-lg leading-relaxed font-light">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-20 bg-gradient-to-r from-transparent via-luxury-gold to-transparent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  );
}
