import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { sectionImages } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import MagneticButton from '../ui/MagneticButton';
import TiltCard from '../ui/TiltCard';
import LazyImage from '../ui/LazyImage';

export default function OfferBanner() {
  const [ref, inView] = useInView();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.98]);

  return (
    <section className="py-16 md:py-20" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          style={{ scale }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          <TiltCard intensity={6} scale={1.01} className="rounded-3xl">
            <div className="relative rounded-3xl overflow-hidden min-h-[280px]">
              <LazyImage
                src={sectionImages.offer}
                alt="Special offer"
                className="absolute inset-0 h-full min-h-[280px]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/90 via-luxury-black/70 to-luxury-black/50" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-luxury-gold/10 to-transparent skew-x-12"
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
              />
              <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-luxury-gold mb-6">
                    <Sparkles size={16} />
                    <span className="text-xs font-semibold tracking-[0.3em] uppercase">
                      Exclusive Offer
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-semibold text-luxury-white leading-tight">
                    Flat <span className="text-gradient-gold">30% OFF</span>
                    <br />
                    <span className="hero-outline-text not-italic text-3xl md:text-5xl">First Visit</span>
                  </h3>
                  <p className="mt-5 text-luxury-cream max-w-md">
                    Book your first appointment and enjoy a welcome discount in our modern studio.
                  </p>
                </div>
                <MagneticButton href="#booking" variant="primary" className="shrink-0 px-10">
                  Claim Offer
                </MagneticButton>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
