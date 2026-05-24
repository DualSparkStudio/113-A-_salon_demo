import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { aboutCounters, img } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import AnimatedCounter from '../ui/AnimatedCounter';
import LazyImage from '../ui/LazyImage';
import TiltCard from '../ui/TiltCard';
import FloatingOrbs from '../ui/FloatingOrbs';

const highlights = [
  'Award-winning master stylists',
  'Clean, modern product lines',
  'Private suites available',
  'Complimentary refreshments',
];

const aboutAlts = ['Salon interior', 'Stylist at work', 'Spa treatment'];

export default function About() {
  const [ref, inView] = useInView();
  const [counterRef, countersInView] = useInView({ threshold: 0.3 });

  return (
    <section id="about" className="py-24 md:py-32 bg-section-alt relative overflow-hidden section-3d-wrap">
      <FloatingOrbs className="opacity-40" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-2 gap-4">
              <TiltCard intensity={10} className="col-span-1 rounded-2xl">
                <LazyImage
                  src={img.about[0]}
                  alt={aboutAlts[0]}
                  className="rounded-2xl h-64 md:h-80 hero-card-3d"
                />
              </TiltCard>
              <TiltCard intensity={12} className="col-span-1 mt-8 rounded-2xl">
                <LazyImage
                  src={img.about[1]}
                  alt={aboutAlts[1]}
                  className="rounded-2xl h-48 md:h-56 hero-card-3d"
                />
              </TiltCard>
              <TiltCard intensity={8} className="col-span-2 -mt-4 rounded-2xl">
                <LazyImage
                  src={img.about[2]}
                  alt={aboutAlts[2]}
                  className="rounded-2xl h-40 md:h-48 hero-card-3d"
                />
              </TiltCard>
            </div>
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 hidden md:block">
              <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-luxury-gold">
                10+
              </p>
              <p className="text-sm text-luxury-cream mt-1">Years of Excellence</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              label="About Us"
              title="A Modern Beauty Sanctuary"
              subtitle="Founded in Beverly Hills, Lumière blends minimalist design with expert artistry."
              align="left"
            />

            <p className="text-luxury-cream leading-relaxed mb-6 -mt-8">
              Born from a passion for calm, contemporary beauty, Lumière has become the destination
              for clients who want refined results in a serene, light-filled space.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-luxury-white/80">
                  <span className="w-5 h-5 rounded-full bg-luxury-accent/20 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-luxury-accent" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div
              ref={counterRef}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-luxury-border"
            >
              {aboutCounters.map((counter) => (
                <div key={counter.label}>
                  <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-semibold text-luxury-gold">
                    <AnimatedCounter
                      value={counter.value}
                      suffix={counter.suffix}
                      inView={countersInView}
                    />
                  </p>
                  <p className="text-xs text-luxury-cream mt-1 tracking-wide">{counter.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
