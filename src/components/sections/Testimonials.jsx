import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView();

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-section-alt relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,133,138,0.08),transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          subtitle="Trusted by thousands of discerning clients who expect nothing but the extraordinary."
        />

        <motion.div
          ref={ref}
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <Quote
              size={48}
              className="absolute -top-4 -left-2 text-luxury-gold/20"
              aria-hidden
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="glass rounded-3xl p-8 md:p-12 text-center"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-luxury-gold fill-luxury-gold" />
                  ))}
                </div>

                <p className="text-lg md:text-xl text-luxury-cream/80 leading-relaxed font-light italic">
                  &ldquo;{t.review}&rdquo;
                </p>

                <div className="mt-8 flex flex-col items-center gap-3">
                  <LazyImage
                    src={t.image}
                    alt={t.name}
                    className="w-16 h-16 rounded-full border-2 border-luxury-gold/40"
                    imgClassName="rounded-full"
                  />
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-luxury-white">
                      {t.name}
                    </p>
                    <p className="text-sm text-luxury-cream/50">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={prev}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-luxury-cream hover:text-luxury-gold transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-8 bg-luxury-gold' : 'w-1.5 bg-luxury-cream/30'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-luxury-cream hover:text-luxury-gold transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
