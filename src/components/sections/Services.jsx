import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';
import TiltCard from '../ui/TiltCard';
import FloatingOrbs from '../ui/FloatingOrbs';

export default function Services() {
  const [ref, inView] = useInView();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 50, rotateX: -12 },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden section-3d-wrap">
      <FloatingOrbs className="opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,133,138,0.1),transparent_55%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <SectionHeading
          label="Our Services"
          title="Curated Luxury Treatments"
          subtitle="Each service is a bespoke experience, delivered by master artisans using the finest products in the industry."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {services.map((service, index) => {
            const Icon = Icons[service.icon] || Icons.Sparkles;
            return (
              <motion.div key={service.id} variants={item}>
                <TiltCard intensity={14} scale={1.03} className="h-full">
                  <article className="group luxury-border-glow rounded-2xl overflow-hidden bg-luxury-dark/90 h-full border border-luxury-gold/5 hover:border-luxury-gold/20 transition-colors duration-500">
                    <div className="relative h-52 overflow-hidden">
                      <LazyImage
                        src={service.image}
                        alt={service.title}
                        className="h-full"
                        imgClassName="group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent" />
                      <motion.div
                        className="absolute top-4 right-4 w-11 h-11 rounded-xl glass flex items-center justify-center"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon size={20} className="text-luxury-gold" />
                      </motion.div>
                      <span className="absolute bottom-4 left-4 text-[10px] tracking-[0.3em] uppercase text-luxury-gold/80">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-luxury-white group-hover:text-luxury-gold transition-colors">
                          {service.title}
                        </h3>
                        <ArrowUpRight
                          size={18}
                          className="text-luxury-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                        />
                      </div>
                      <p className="mt-3 text-sm text-luxury-cream/60 leading-relaxed">
                        {service.description}
                      </p>
                      <p className="mt-5 text-luxury-gold font-medium text-sm">
                        From <span className="text-lg font-semibold">${service.price}</span>
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
